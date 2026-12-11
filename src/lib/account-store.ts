"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

export type LoginProvider = "github" | "google";
export type PlanId = "free" | "pro-monthly" | "pro-yearly" | "lifetime" | "team";
export type SeatRole = "owner" | "admin" | "editor" | "viewer";

export type Seat = {
  id: string;
  name: string;
  role: SeatRole;
  /** Whether this seat counts toward the team's required paid seat. */
  paid: boolean;
};

export type Team = {
  name: string;
  seats: Seat[];
};

export type AccountState = {
  signedIn: boolean;
  provider: LoginProvider | null;
  name: string;
  email: string;
  plan: PlanId;
  apiKey: string;
  aiUsageUsed: number;
  aiUsageLimit: number;
  observability: boolean;
  loginError: string | null;
  checkoutError: string | null;
  /** Timestamps (ms) of recent checkout attempts, for the rate-limit demo. */
  checkoutAttempts: number[];
  team: Team | null;
};

export const LOGIN_PROVIDERS: { id: LoginProvider; label: string }[] = [
  { id: "github", label: "Log in with GitHub" },
  { id: "google", label: "Log in with Google" },
];

export const PLANS: {
  id: PlanId;
  label: string;
  price: string;
  onSale: boolean;
  description: string;
}[] = [
  { id: "free", label: "Free", price: "$0", onSale: true, description: "A few systems, read-only registries." },
  { id: "pro-monthly", label: "Pro monthly", price: "$12/mo", onSale: true, description: "Unlimited systems, full AI usage." },
  { id: "pro-yearly", label: "Pro yearly", price: "$96/yr", onSale: true, description: "The shadcn/ui kit for Figma, included with yearly plans." },
  { id: "lifetime", label: "Lifetime", price: "$299 once", onSale: false, description: "A past deal. Existing holders keep it; it is not sold to new accounts." },
  { id: "team", label: "Team", price: "$32/seat/mo", onSale: true, description: "Every paid seat includes the shadcn/ui kit for Figma." },
];

export const TEAM_NAME_MAX = 40;
export const FREE_SYSTEM_LIMIT = 3;
export const FREE_COMPONENT_LIMIT = 5;
const LIFETIME_AI_USAGE_LIMIT = 50;
const CHECKOUT_RATE_LIMIT = 3;
const CHECKOUT_RATE_WINDOW_MS = 60_000;

const KEY = "manager:account";

const DEFAULT_ACCOUNT: AccountState = {
  signedIn: false,
  provider: null,
  name: "",
  email: "",
  plan: "free",
  apiKey: "",
  aiUsageUsed: 0,
  aiUsageLimit: LIFETIME_AI_USAGE_LIMIT,
  observability: false,
  loginError: null,
  checkoutError: null,
  checkoutAttempts: [],
  team: null,
};

const listeners = new Set<() => void>();
let snapshot: AccountState = DEFAULT_ACCOUNT;
let raw: string | null = null;

/** Stored values are withheld until after hydration, so the first client render
 *  matches the server's and React does not report a mismatch. */
let hydrated = false;

function read(): AccountState {
  if (typeof window === "undefined" || !hydrated) return DEFAULT_ACCOUNT;
  const next = window.localStorage.getItem(KEY);
  if (next !== raw) {
    raw = next;
    try {
      const parsed = next ? (JSON.parse(next) as Partial<AccountState>) : null;
      snapshot = parsed ? { ...DEFAULT_ACCOUNT, ...parsed } : DEFAULT_ACCOUNT;
    } catch {
      snapshot = DEFAULT_ACCOUNT;
    }
  }
  return snapshot;
}

function write(next: AccountState) {
  window.localStorage.setItem(KEY, JSON.stringify(next));
  raw = window.localStorage.getItem(KEY);
  snapshot = next;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

const randomId = () => Math.random().toString(36).slice(2, 10);

/** Whether the team has at least one seat that counts as paid. */
export const hasPaidSeat = (team: Team | null) => !!team && team.seats.some((s) => s.paid);

export const paidSeatCount = (team: Team | null) =>
  team ? team.seats.filter((s) => s.paid).length : 0;

/** Whether another checkout attempt would be refused as too many in a minute —
 *  the same window requestCheckout enforces, rather than a count of every
 *  attempt ever made. */
export const isCheckoutPaused = (account: AccountState) => {
  // The count gate comes first so the common case reads no clock: a prerender
  // sees DEFAULT_ACCOUNT, and Next refuses Date.now() while prerendering.
  if (account.checkoutAttempts.length < CHECKOUT_RATE_LIMIT) return false;
  const now = Date.now();
  return (
    account.checkoutAttempts.filter((t) => now - t < CHECKOUT_RATE_WINDOW_MS).length >=
    CHECKOUT_RATE_LIMIT
  );
};

/** Out of included usage, and no API key to fall back to. */
export const isOutOfAiUsage = (account: AccountState) =>
  !account.apiKey && account.aiUsageUsed >= account.aiUsageLimit;

export function useAccount() {
  const account = useSyncExternalStore(subscribe, read, () => DEFAULT_ACCOUNT);

  useEffect(() => {
    if (hydrated) return;
    hydrated = true;
    raw = null;
    read();
    listeners.forEach((l) => l());
  }, []);

  const patch = useCallback((next: Partial<AccountState>) => {
    write({ ...read(), ...next });
  }, []);

  const login = useCallback(
    (provider: LoginProvider) => {
      const known = LOGIN_PROVIDERS.find((p) => p.id === provider);
      if (!known) {
        // shortcut: the button set only ever passes a known provider; this guards
        // a future caller passing something else.
        patch({ loginError: "Log-in failed" });
        return;
      }
      patch({
        signedIn: true,
        provider,
        name: "Jane",
        email: provider === "github" ? "jane@users.noreply.github.com" : "jane@example.com",
        plan: "lifetime",
        // The demo starts post-Lifetime-usage, so the API-key states are reachable
        // without a separate "simulate usage" control.
        aiUsageUsed: LIFETIME_AI_USAGE_LIMIT,
        aiUsageLimit: LIFETIME_AI_USAGE_LIMIT,
        loginError: null,
      });
    },
    [patch],
  );

  const logout = useCallback(() => write(DEFAULT_ACCOUNT), []);

  const setApiKey = useCallback((key: string) => patch({ apiKey: key.trim() }), [patch]);

  const setObservability = useCallback(
    (enabled: boolean) => patch({ observability: enabled }),
    [patch],
  );

  const choosePlan = useCallback(
    (planId: PlanId) => patch({ plan: planId, checkoutError: null }),
    [patch],
  );

  /** Validates a checkout attempt. Returns the pending message on success, or
   *  records and returns the failure so the caller can render it immediately. */
  const requestCheckout = useCallback(
    (planId: PlanId): { ok: boolean; message: string } => {
      const current = read();
      if (!current.signedIn) {
        const message = "Log in to buy a plan.";
        patch({ checkoutError: message });
        return { ok: false, message };
      }
      const now = Date.now();
      const recent = current.checkoutAttempts.filter((t) => now - t < CHECKOUT_RATE_WINDOW_MS);
      if (recent.length >= CHECKOUT_RATE_LIMIT) {
        const message = "Too many checkout attempts in a minute. Wait a minute, then try again.";
        patch({ checkoutError: message, checkoutAttempts: recent });
        return { ok: false, message };
      }
      const plan = PLANS.find((p) => p.id === planId);
      if (plan && !plan.onSale) {
        const message = "That plan is not on sale right now.";
        patch({ checkoutError: message, checkoutAttempts: [...recent, now] });
        return { ok: false, message };
      }
      patch({ checkoutError: null, checkoutAttempts: [...recent, now] });
      return { ok: true, message: "Opening checkout…" };
    },
    [patch],
  );

  /** This clone has no payment provider: every attempt that gets this far ends here. */
  const finishCheckout = useCallback(() => patch({ checkoutError: "Checkout did not start" }), [patch]);

  const createTeam = useCallback(
    (name: string) => {
      const current = read();
      const ownerPaid = current.plan !== "lifetime";
      patch({
        team: {
          name: (name.trim() || "New team").slice(0, TEAM_NAME_MAX),
          seats: [{ id: "owner", name: current.name || "You", role: "owner", paid: ownerPaid }],
        },
      });
    },
    [patch],
  );

  const renameTeam = useCallback(
    (name: string) => {
      const current = read();
      if (!current.team) return;
      patch({ team: { ...current.team, name: name.slice(0, TEAM_NAME_MAX) } });
    },
    [patch],
  );

  const discardTeam = useCallback(() => patch({ team: null }), [patch]);

  const addSeat = useCallback(
    (role: SeatRole = "editor") => {
      const current = read();
      if (!current.team) return;
      const seat: Seat = {
        id: randomId(),
        name: `Member ${current.team.seats.length + 1}`,
        role,
        paid: true,
      };
      patch({ team: { ...current.team, seats: [...current.team.seats, seat] } });
    },
    [patch],
  );

  const removeSeat = useCallback(
    (id: string) => {
      const current = read();
      if (!current.team) return;
      patch({ team: { ...current.team, seats: current.team.seats.filter((s) => s.id !== id || s.role === "owner") } });
    },
    [patch],
  );

  const setSeatRole = useCallback(
    (id: string, role: SeatRole) => {
      const current = read();
      if (!current.team) return;
      patch({
        team: {
          ...current.team,
          seats: current.team.seats.map((s) => (s.id === id && s.role !== "owner" ? { ...s, role } : s)),
        },
      });
    },
    [patch],
  );

  return {
    account,
    login,
    logout,
    setApiKey,
    setObservability,
    choosePlan,
    requestCheckout,
    finishCheckout,
    createTeam,
    renameTeam,
    discardTeam,
    addSeat,
    removeSeat,
    setSeatRole,
  };
}
