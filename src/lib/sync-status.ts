"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { Workspace } from "./system-store";

/**
 * The save/sync status this clone actually has: everything funnels through
 * `localStorage`, so this module watches that seam rather than any network
 * call. Two sources feed it:
 *  - every `Storage#setItem` (patched once, globally) reports saving / saved /
 *    the write throwing (private-mode or quota);
 *  - genuine cross-tab `storage` events on the workspace key (filtered by
 *    `isTrusted`, so the synthetic event versions.ts dispatches for a local
 *    Restore is never mistaken for another tab).
 *
 * This clone has no server, so every reference string that implies one
 * ("The server could not be reached…", "These edits have not reached the
 * server yet.") is skipped as dishonest; see the task report for the full list.
 */

const WORKSPACE_KEY = "manager:workspace";
const NOTICE_LIFETIME_MS = 6000;
const SAVED_SETTLE_MS = 400;

export type SyncStatus =
  | { kind: "saved" }
  | { kind: "saving" }
  | { kind: "local-only"; label: string; message: string }
  | { kind: "deleted-elsewhere"; label: string; message: string }
  | { kind: "opened-elsewhere"; label: string; message: string }
  | { kind: "changed-elsewhere"; label: string; message: string }
  | { kind: "created-elsewhere"; label: string; message: string }
  | { kind: "merged-elsewhere"; label: string; message: string; detail: string }
  /** No short label: the reference has no chip word for this one, and copy is
   *  never invented here, so the chip carries the whole sentence. */
  | { kind: "merge-failed"; message: string };

const SAVED: SyncStatus = { kind: "saved" };

let current: SyncStatus = SAVED;
const listeners = new Set<() => void>();
let savingTimer: ReturnType<typeof setTimeout> | null = null;
let noticeTimer: ReturnType<typeof setTimeout> | null = null;

function set(next: SyncStatus) {
  current = next;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return current;
}

function clearNoticeAfter(ms: number) {
  if (noticeTimer) clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => set(SAVED), ms);
}

// --- Patch 1: every localStorage write, wherever it comes from. ---------

type PatchableStorage = typeof Storage.prototype & { __syncStatusPatched?: boolean };

function patchSetItem() {
  if (typeof window === "undefined") return;
  const proto = Storage.prototype as PatchableStorage;
  if (proto.__syncStatusPatched) return;
  proto.__syncStatusPatched = true;
  const original = proto.setItem;
  proto.setItem = function patchedSetItem(this: Storage, key: string, value: string) {
    set({ kind: "saving" });
    try {
      original.call(this, key, value);
    } catch (error) {
      set({
        kind: "local-only",
        label: "Change not saved",
        message: "Could not save changes.",
      });
      throw error;
    }
    if (savingTimer) clearTimeout(savingTimer);
    savingTimer = setTimeout(() => set(SAVED), SAVED_SETTLE_MS);
  };
}

// --- Patch 2: genuine cross-tab writes to the workspace key. ------------

function classify(before: Workspace, after: Workspace) {
  const activeId = before.activeId;
  const beforeIds = new Set(before.systems.map((s) => s.id));
  const afterIds = new Set(after.systems.map((s) => s.id));

  if (beforeIds.has(activeId) && !afterIds.has(activeId)) {
    set({
      kind: "deleted-elsewhere",
      label: "Deleted elsewhere",
      message: "This system was deleted in another tab.",
    });
    clearNoticeAfter(NOTICE_LIFETIME_MS);
    return;
  }

  if (after.activeId !== before.activeId) {
    set({
      kind: "opened-elsewhere",
      label: "Opened elsewhere",
      message: "Opened the newer version from another tab",
    });
    clearNoticeAfter(NOTICE_LIFETIME_MS);
    return;
  }

  const beforeActive = before.systems.find((s) => s.id === activeId);
  const afterActive = after.systems.find((s) => s.id === activeId);
  if (beforeActive && afterActive && JSON.stringify(beforeActive) !== JSON.stringify(afterActive)) {
    set({
      kind: "changed-elsewhere",
      label: "Changed elsewhere",
      message: "This system changed elsewhere and nothing here was unsaved.",
    });
    clearNoticeAfter(NOTICE_LIFETIME_MS);
    return;
  }

  const otherChanged = before.systems.some((b) => {
    if (b.id === activeId) return false;
    const match = after.systems.find((a) => a.id === b.id);
    return match ? JSON.stringify(match) !== JSON.stringify(b) : false;
  });
  if (otherChanged) {
    set({
      kind: "merged-elsewhere",
      label: "Merged",
      message: "Merged with changes from another tab",
      detail: "Both sets of edits are saved.",
    });
    clearNoticeAfter(NOTICE_LIFETIME_MS);
    return;
  }

  const created = after.systems.some((a) => !beforeIds.has(a.id));
  if (created) {
    set({
      kind: "created-elsewhere",
      label: "Created elsewhere",
      message: "An agent or another tab created it. The system you have open stays open.",
    });
    clearNoticeAfter(NOTICE_LIFETIME_MS);
  }
}

function onStorage(event: StorageEvent) {
  // A same-tab dispatch (versions.ts's Restore) is never trusted; only a
  // browser-generated cross-tab event should read as "another tab".
  if (!event.isTrusted) return;
  if (event.key !== WORKSPACE_KEY) return;
  if (!event.oldValue || !event.newValue) return;
  try {
    const before = JSON.parse(event.oldValue) as Workspace;
    const after = JSON.parse(event.newValue) as Workspace;
    classify(before, after);
  } catch {
    // Another tab wrote a snapshot this build cannot parse, so there is nothing
    // to reconcile against — say so rather than swallow the event.
    set({
      kind: "merge-failed",
      message: "Could not merge with changes from another tab, reload to see the latest version.",
    });
    clearNoticeAfter(NOTICE_LIFETIME_MS);
  }
}

let listening = false;
function startListening() {
  if (listening || typeof window === "undefined") return;
  listening = true;
  patchSetItem();
  window.addEventListener("storage", onStorage);
}

export function useSyncStatus(): SyncStatus {
  const status = useSyncExternalStore(subscribe, getSnapshot, () => SAVED);

  useEffect(() => {
    startListening();
  }, []);

  return status;
}
