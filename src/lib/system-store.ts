"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import {
  CONTROL_STEPS,
  DEFAULT_SYSTEM,
  RADIUS_PRESETS,
  RADIUS_STEPS,
  radiusPx,
  systemVars,
  type SystemState,
} from "./system-defaults";

export { CONTROL_STEPS, DEFAULT_SYSTEM, RADIUS_PRESETS, RADIUS_STEPS, radiusPx, systemVars };
export type { SystemState };

const KEY = "manager:workspace";

/** Bump this if the stored shape changes in a way older code can't safely
 *  read. A build that sees a higher number than this knows the file was
 *  written by a newer version of the app, and must not guess at its shape. */
const WORKSPACE_SCHEMA_VERSION = 1;

export type Workspace = { systems: SystemState[]; activeId: string; schemaVersion?: number };

const DEFAULT_WORKSPACE: Workspace = {
  systems: [DEFAULT_SYSTEM],
  activeId: DEFAULT_SYSTEM.id,
};

/** Why the stored workspace could not be trusted as read, so the UI can say
 *  which case it was instead of silently falling back to the default. Stays
 *  set until the next successful read or write clears it. */
export type WorkspaceLoadIssue =
  | { kind: "unreadable" }
  | { kind: "newer-schema" }
  | { kind: "missing-active" };

let loadIssue: WorkspaceLoadIssue | null = null;

const slugFor = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "system";
const listeners = new Set<() => void>();
let snapshot: Workspace = DEFAULT_WORKSPACE;
let raw: string | null = null;

/** Edit history, so the top bar's undo and redo do what they say. */
let past: Workspace[] = [];
let future: Workspace[] = [];

/** Whether this JS session (since the last full page load) has pushed
 *  anything to `past` yet. Empty history with this still false means the
 *  history simply never existed here — the page was reloaded (or this is
 *  the first load) — rather than having been undone all the way through. */
let pushedThisSession = false;

/** Set when a real redo step got discarded by a fresh edit (write() clears
 *  `future` on every tracked change), so an empty `future` can say why. */
let redoClearedByEdit = false;

/** Set by a genuine cross-tab write to the workspace key. The next local
 *  undo discards the now-stale top of `past` instead of applying it. */
let crossTabDirty = false;
let crossTabWatcherAttached = false;

function attachCrossTabWatcher() {
  if (crossTabWatcherAttached || typeof window === "undefined") return;
  crossTabWatcherAttached = true;
  window.addEventListener("storage", (event) => {
    // A same-tab synthetic dispatch (versions.ts's Restore) is never
    // trusted; only a browser-generated event is really another tab.
    if (event.isTrusted && event.key === KEY) crossTabDirty = true;
  });
}

/** Stored values are withheld until after hydration, so the first client render
 *  matches the server's and React does not report a mismatch. */
let hydrated = false;

function read(): Workspace {
  if (typeof window === "undefined" || !hydrated) return DEFAULT_WORKSPACE;
  const next = window.localStorage.getItem(KEY);
  if (next !== raw) {
    raw = next;
    loadIssue = null;
    try {
      const parsed = next ? (JSON.parse(next) as Partial<Workspace>) : null;
      if (
        parsed &&
        typeof parsed.schemaVersion === "number" &&
        parsed.schemaVersion > WORKSPACE_SCHEMA_VERSION
      ) {
        // Written by a build ahead of this one: its shape cannot be assumed
        // safe to read, so fall back rather than guess at unknown fields.
        loadIssue = { kind: "newer-schema" };
        snapshot = DEFAULT_WORKSPACE;
        return snapshot;
      }
      const systems = parsed?.systems?.length
        ? parsed.systems.map((system) => ({ ...DEFAULT_SYSTEM, ...system }))
        : DEFAULT_WORKSPACE.systems;
      const hasActive = systems.some((s) => s.id === parsed?.activeId);
      if (parsed?.systems?.length && parsed.activeId && !hasActive) {
        // A real stored workspace whose active id no longer resolves to any
        // of its systems (deleted elsewhere, or a stale shared link).
        loadIssue = { kind: "missing-active" };
      }
      const activeId = hasActive ? (parsed?.activeId as string) : systems[0].id;
      snapshot = { systems, activeId };
    } catch {
      loadIssue = { kind: "unreadable" };
      snapshot = DEFAULT_WORKSPACE;
    }
  }
  return snapshot;
}

const activeOf = (workspace: Workspace) =>
  workspace.systems.find((s) => s.id === workspace.activeId) ?? workspace.systems[0];

function write(next: Workspace, { track = true } = {}) {
  if (track) {
    past = [...past.slice(-49), read()];
    pushedThisSession = true;
    if (future.length > 0) redoClearedByEdit = true;
    future = [];
  }
  window.localStorage.setItem(KEY, JSON.stringify({ ...next, schemaVersion: WORKSPACE_SCHEMA_VERSION }));
  raw = window.localStorage.getItem(KEY);
  snapshot = next;
  loadIssue = null;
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

/** Why an undo did nothing, so the top bar can say which case it was. */
export type UndoReason =
  | "Can't undo after a reload"
  | "Can't undo: no longer in the history"
  | "Partly undone: finish with the top bar's arrows"
  | "Redo the earlier changes first";

/** Why a redo did nothing. */
export type RedoReason =
  | "Can't redo after a reload"
  | "Can't redo: newer edits replaced it"
  | "Undo the newer changes first";

export type UndoResult = { ok: true } | { ok: false; reason: UndoReason };
export type RedoResult = { ok: true } | { ok: false; reason: RedoReason };

/** Writes a marker override through the same tracked path useSystem().setMarker
 *  uses, for callers that are not components. The inspector's layer editing
 *  went straight to the rendered element and to its own store, so Undo stayed
 *  disabled after a visible change — an editor whose Undo does not cover its
 *  own edits. */
export function setMarkerClasses(marker: string, classes: string[]) {
  const current = read();
  const active = activeOf(current);
  write({
    ...current,
    systems: current.systems.map((entry) =>
      entry.id === current.activeId
        ? { ...entry, markers: { ...active.markers, [marker]: classes } }
        : entry,
    ),
  });
}

export function useSystem() {
  const workspace = useSyncExternalStore(subscribe, read, () => DEFAULT_WORKSPACE);

  useEffect(() => {
    if (hydrated) return;
    hydrated = true;
    raw = null;
    read();
    attachCrossTabWatcher();
    listeners.forEach((l) => l());
  }, []);

  const system = activeOf(workspace);

  const patchActive = useCallback((patch: Partial<SystemState>) => {
    const current = read();
    write({
      ...current,
      systems: current.systems.map((s) =>
        s.id === current.activeId ? { ...s, ...patch } : s,
      ),
    });
  }, []);

  const update = patchActive;

  const setMarker = useCallback(
    (marker: string, classes: string[]) => {
      const current = read();
      const active = activeOf(current);
      patchActive({ markers: { ...active.markers, [marker]: classes } });
    },
    [patchActive],
  );

  const resetMarker = useCallback(
    (marker: string) => {
      const current = read();
      const active = activeOf(current);
      const next = { ...active.markers };
      delete next[marker];
      patchActive({ markers: next });
    },
    [patchActive],
  );

  const setToken = useCallback(
    (theme: "light" | "dark", token: string, value: string) => {
      const current = read();
      const active = activeOf(current);
      patchActive({ [theme]: { ...active[theme], [token]: value } } as Partial<SystemState>);
    },
    [patchActive],
  );

  const selectSystem = useCallback((id: string) => {
    write({ ...read(), activeId: id });
  }, []);

  /** Returns null (instead of the new id) when the write was refused, e.g.
   *  localStorage quota or private browsing. */
  const createSystem = useCallback((name: string, extra?: Partial<SystemState>): string | null => {
    const current = read();
    const id = `${slugFor(name)}-${Date.now().toString(36)}`;
    const next: SystemState = { ...DEFAULT_SYSTEM, ...extra, id, name, slug: slugFor(name) };
    try {
      write({ systems: [...current.systems, next], activeId: id });
    } catch {
      return null;
    }
    return id;
  }, []);

  const duplicateSystem = useCallback(() => {
    const current = read();
    const active = activeOf(current);
    const name = `${active.name} copy`;
    const id = `${slugFor(name)}-${Date.now().toString(36)}`;
    write({
      systems: [...current.systems, { ...active, id, name, slug: slugFor(name) }],
      activeId: id,
    });
    return id;
  }, []);

  const deleteSystem = useCallback((id: string) => {
    const current = read();
    if (current.systems.length === 1) return;
    const systems = current.systems.filter((s) => s.id !== id);
    write({ systems, activeId: current.activeId === id ? systems[0].id : current.activeId });
  }, []);

  const reset = useCallback(() => write(DEFAULT_WORKSPACE), []);

  const undo = useCallback((): UndoResult => {
    if (crossTabDirty) {
      // The top of `past` (if any) was recorded before another tab's or an
      // agent's write; applying it now would silently fight that edit.
      crossTabDirty = false;
      if (past.length > 0) {
        // Drop the now-stale step and ask for one more undo, which then
        // acts on the step before it.
        past.pop();
        return { ok: false, reason: "Partly undone: finish with the top bar's arrows" };
      }
      if (future.length > 0) {
        // Nothing local left to undo, but the redo stack holds changes from
        // before the cross-tab write — redoing it now would overwrite that
        // write, so send them through undo's reconciliation first.
        return { ok: false, reason: "Redo the earlier changes first" };
      }
    }
    const previous = past.pop();
    if (!previous) {
      return {
        ok: false,
        reason: pushedThisSession ? "Can't undo: no longer in the history" : "Can't undo after a reload",
      };
    }
    future = [read(), ...future.slice(0, 49)];
    redoClearedByEdit = false;
    write(previous, { track: false });
    return { ok: true };
  }, []);

  const redo = useCallback((): RedoResult => {
    if (crossTabDirty) {
      // Another tab or an agent changed the live workspace since this redo
      // step was recorded; applying it now would silently overwrite that
      // change. Undo resolves the cross-tab write first.
      return { ok: false, reason: "Undo the newer changes first" };
    }
    const [next, ...rest] = future;
    if (!next) {
      return {
        ok: false,
        reason: redoClearedByEdit ? "Can't redo: newer edits replaced it" : "Can't redo after a reload",
      };
    }
    future = rest;
    past = [...past.slice(-49), read()];
    pushedThisSession = true;
    write(next, { track: false });
    return { ok: true };
  }, []);

  return {
    system,
    systems: workspace.systems,
    update,
    setToken,
    setMarker,
    resetMarker,
    selectSystem,
    createSystem,
    duplicateSystem,
    deleteSystem,
    reset,
    undo,
    redo,
    canUndo: past.length > 0,
    canRedo: future.length > 0,
    /** Why the stored workspace could not be trusted as read, or null when
     *  it loaded cleanly. */
    loadIssue,
    /** False for the one tick between mount and hydration (same pattern as
     *  versions.ts and account-store.ts), so callers can say "loading"
     *  instead of flashing the default workspace. */
    ready: hydrated,
  };
}

