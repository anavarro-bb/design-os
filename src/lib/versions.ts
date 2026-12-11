"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

/**
 * Local version history for the active workspace. No backend: every version
 * is a snapshot of system-store's own "manager:workspace" localStorage entry.
 *
 * The reference's rule, which this module implements:
 * "A version is kept before each agent's run of edits and before each restore."
 * This app has no agent subsystem, so only the restore half is wired up below;
 * `keep` is exposed with a typed `reason` so an agent runner could call it too.
 */
const WORKSPACE_KEY = "manager:workspace";
const KEY = "manager:versions";
const MAX_VERSIONS = 50;

export type VersionReason = "Before an agent's run of edits" | "Before a restore";

export type Version = {
  id: string;
  keptAt: number;
  reason: VersionReason;
  /** The exact workspace JSON this version restores. */
  snapshot: string;
};

const listeners = new Set<() => void>();
let snapshot: Version[] = [];
let raw: string | null = null;

/** Withheld until after hydration, so the first client render matches the
 *  server's and React does not report a mismatch (same pattern as system-store). */
let hydrated = false;

function read(): Version[] {
  if (typeof window === "undefined" || !hydrated) return [];
  const next = window.localStorage.getItem(KEY);
  if (next !== raw) {
    raw = next;
    try {
      const parsed: unknown = next ? JSON.parse(next) : [];
      snapshot = Array.isArray(parsed) ? (parsed as Version[]) : [];
    } catch {
      snapshot = [];
    }
  }
  return snapshot;
}

function write(next: Version[]) {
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

export function useVersions() {
  const list = useSyncExternalStore(subscribe, read, () => []);

  useEffect(() => {
    if (hydrated) return;
    hydrated = true;
    raw = null;
    read();
    listeners.forEach((l) => l());
  }, []);

  const keep = useCallback((reason: VersionReason) => {
    try {
      const current = window.localStorage.getItem(WORKSPACE_KEY);
      if (!current) return;
      const next: Version[] = [
        { id: `v-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`, keptAt: Date.now(), reason, snapshot: current },
        ...read(),
      ].slice(0, MAX_VERSIONS);
      write(next);
    } catch {
      // shortcut: a failed keep (storage quota/private mode) is dropped silently;
      // the next keep or restore tries again. Upgrade if versions start going missing.
    }
  }, []);

  const restore = useCallback(
    (id: string): boolean => {
      const version = read().find((v) => v.id === id);
      if (!version) return false;
      try {
        keep("Before a restore");
        window.localStorage.setItem(WORKSPACE_KEY, version.snapshot);
        // system-store's own writes notify its listeners directly, but a write
        // from here has to reach it the same way a real other tab would: fire
        // the "storage" event ourselves so its subscribers re-read and update.
        window.dispatchEvent(
          new StorageEvent("storage", {
            key: WORKSPACE_KEY,
            newValue: version.snapshot,
            storageArea: window.localStorage,
          }),
        );
        return true;
      } catch {
        return false;
      }
    },
    [keep],
  );

  return { list, ready: hydrated, keep, restore };
}
