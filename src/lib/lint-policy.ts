"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import {
  DEFAULT_POLICY,
  DEFAULT_SEVERITY,
  LINT_PRESETS,
  LINT_RULES,
  LINT_SCOPES,
  SEVERITY_LABEL,
  type LintCategory,
  type LintRule,
  type LintScope,
  type Policy,
  type Severity,
} from "./lint-rules";

export { DEFAULT_POLICY, LINT_PRESETS, LINT_RULES, LINT_SCOPES, SEVERITY_LABEL };
export type { LintCategory, LintRule, LintScope, Policy, Severity };

const KEY = "manager:lint-policy";
const listeners = new Set<() => void>();
let snapshot: Policy = DEFAULT_POLICY;
let raw: string | null = null;
let hydrated = false;

function read(): Policy {
  if (typeof window === "undefined" || !hydrated) return DEFAULT_POLICY;
  const next = window.localStorage.getItem(KEY);
  if (next !== raw) {
    raw = next;
    try {
      snapshot = next
        ? { ...DEFAULT_POLICY, ...(JSON.parse(next) as Partial<Policy>) }
        : DEFAULT_POLICY;
    } catch {
      snapshot = DEFAULT_POLICY;
    }
  }
  return snapshot;
}

function write(next: Policy) {
  window.localStorage.setItem(KEY, JSON.stringify(next));
  raw = window.localStorage.getItem(KEY);
  snapshot = next;
  listeners.forEach((l) => l());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
};

export function useLintPolicy() {
  const policy = useSyncExternalStore(subscribe, read, () => DEFAULT_POLICY);

  useEffect(() => {
    if (hydrated) return;
    hydrated = true;
    raw = null;
    read();
    listeners.forEach((l) => l());
  }, []);

  const setSeverity = useCallback((id: string, severity: Severity) => {
    const current = read();
    if (current.locked[id]) return;
    write({ ...current, severity: { ...current.severity, [id]: severity } });
  }, []);

  const toggleLock = useCallback((id: string) => {
    const current = read();
    write({ ...current, locked: { ...current.locked, [id]: !current.locked[id] } });
  }, []);

  const setRestyling = useCallback((restyling: boolean) => {
    write({ ...read(), restyling });
  }, []);

  const setScope = useCallback((scope: LintScope) => {
    write({ ...read(), scope });
  }, []);

  /** A preset leaves the locks alone: a locked rule keeps its severity. */
  const applyPreset = useCallback((label: string) => {
    const preset = LINT_PRESETS.find((entry) => entry.label === label);
    if (!preset) return;
    const current = read();
    const severity = { ...current.severity };
    for (const rule of LINT_RULES) {
      if (!current.locked[rule.id]) severity[rule.id] = preset.severity(rule);
    }
    write({ ...current, severity });
  }, []);

  const resetRule = useCallback((id: string) => {
    const current = read();
    if (current.locked[id]) return;
    write({ ...current, severity: { ...current.severity, [id]: DEFAULT_SEVERITY[id] ?? "warn" } });
  }, []);

  const resetRules = useCallback(() => {
    const current = read();
    const severity = { ...current.severity };
    for (const rule of LINT_RULES) {
      if (!current.locked[rule.id]) severity[rule.id] = DEFAULT_SEVERITY[rule.id] ?? "warn";
    }
    write({ ...current, severity });
  }, []);

  const edited = LINT_RULES.filter(
    (rule) => (policy.severity[rule.id] ?? "warn") !== (DEFAULT_SEVERITY[rule.id] ?? "warn"),
  ).length;

  return {
    policy,
    setSeverity,
    toggleLock,
    setRestyling,
    setScope,
    applyPreset,
    resetRule,
    resetRules,
    /** "Edited rules" — how many differ from the ones the system ships. */
    edited,
    /** "Locks are off" when nothing is locked. */
    anyLocked: Object.values(policy.locked).some(Boolean),
  };
}

