"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

/**
 * Local chat list for the Agent tab. No backend: a chat is just a name kept
 * in localStorage, independent of agent-run.ts's turn state (which stays
 * in-memory per mount — this clone does not persist conversation content,
 * only the list of named chats). Every operation reports its result instead
 * of throwing, since there is no server here to retry against; the reference's
 * own copy for each honest local failure is used verbatim.
 *
 * Same read/write/hydrate shape as versions.ts and lint-policy.ts.
 */

const KEY = "manager:agent-chats";
const MAX_CHATS = 50;

export type Chat = { id: string; title: string; createdAt: number };

export type ChatResult = { ok: true; id: string } | { ok: false; reason: string };

const listeners = new Set<() => void>();
let snapshot: Chat[] = [];
let raw: string | null = null;

/** Withheld until after hydration, matching system-store's own convention. */
let hydrated = false;
/** Set when the stored JSON could not be parsed, so the panel can say so. */
let corrupt = false;

function read(): Chat[] {
  if (typeof window === "undefined" || !hydrated) return [];
  const next = window.localStorage.getItem(KEY);
  if (next !== raw) {
    raw = next;
    try {
      const parsed: unknown = next ? JSON.parse(next) : [];
      snapshot = Array.isArray(parsed) ? (parsed as Chat[]) : [];
      corrupt = false;
    } catch {
      snapshot = [];
      corrupt = true;
    }
  }
  return snapshot;
}

/** Returns false on a refused write (quota or private-mode), same as
 *  sync-status's patched setItem would report, so a caller can pick the
 *  reference's own message for that failure. */
function write(next: Chat[]): boolean {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    return false;
  }
  raw = window.localStorage.getItem(KEY);
  snapshot = next;
  corrupt = false;
  listeners.forEach((l) => l());
  return true;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

const titleFor = (count: number) => `Chat ${count + 1}`;

export function useAgentChats() {
  const chats = useSyncExternalStore(subscribe, read, () => []);

  useEffect(() => {
    if (hydrated) return;
    hydrated = true;
    raw = null;
    read();
    listeners.forEach((l) => l());
  }, []);

  const create = useCallback((title?: string): ChatResult => {
    const current = read();
    const id = `chat-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    const chat: Chat = {
      id,
      title: title?.trim() || titleFor(current.length),
      createdAt: Date.now(),
    };
    return write([chat, ...current].slice(0, MAX_CHATS))
      ? { ok: true, id }
      : { ok: false, reason: "Could not start a chat." };
  }, []);

  const rename = useCallback((id: string, title: string): ChatResult => {
    const current = read();
    if (!current.some((c) => c.id === id)) return { ok: false, reason: "Could not open the chat." };
    const next = current.map((c) => (c.id === id ? { ...c, title: title.trim() || c.title } : c));
    return write(next) ? { ok: true, id } : { ok: false, reason: "This chat could not be saved" };
  }, []);

  const remove = useCallback((id: string): ChatResult => {
    const next = read().filter((c) => c.id !== id);
    return write(next) ? { ok: true, id } : { ok: false, reason: "This chat could not be saved" };
  }, []);

  const select = useCallback((id: string): ChatResult => {
    return read().some((c) => c.id === id)
      ? { ok: true, id }
      : { ok: false, reason: "Could not open the chat." };
  }, []);

  return {
    chats,
    ready: hydrated,
    loadError: hydrated && corrupt ? "Could not load chats." : null,
    create,
    rename,
    remove,
    select,
  };
}
