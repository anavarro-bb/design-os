"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

export type Reply = { id: string; author: string; body: string };

export type CommentThread = {
  id: string;
  x: number;
  y: number;
  page: string;
  resolved: boolean;
  unread: boolean;
  replies: Reply[];
};

export type CommentFilter = "all" | "open" | "resolved";

type State = { active: boolean; threads: CommentThread[]; filter: CommentFilter; loadFailed: boolean };

const KEY = "manager:comments";

const listeners = new Set<() => void>();
let state: State = { active: false, threads: [], filter: "all", loadFailed: false };
/** Withheld until after hydration, so the first client render matches the
 *  server's and React does not report a mismatch (same pattern as system-store). */
let hydrated = false;

const emit = (next: State) => {
  state = next;
  listeners.forEach((l) => l());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const EMPTY: State = { active: false, threads: [], filter: "all", loadFailed: false };

const mapThread = (threads: CommentThread[], id: string, patch: Partial<CommentThread>) =>
  threads.map((thread) => (thread.id === id ? { ...thread, ...patch } : thread));

/** Reads the persisted threads. A hand-edited or corrupted blob never
 *  crashes the panel: it comes back empty, with `loadFailed` set so the
 *  panel can say the comments did not load instead of claiming there are
 *  none. */
function readThreads(): { threads: CommentThread[]; loadFailed: boolean } {
  if (typeof window === "undefined") return { threads: [], loadFailed: false };
  const stored = window.localStorage.getItem(KEY);
  if (!stored) return { threads: [], loadFailed: false };
  try {
    const parsed: unknown = JSON.parse(stored);
    return { threads: Array.isArray(parsed) ? (parsed as CommentThread[]) : [], loadFailed: false };
  } catch {
    return { threads: [], loadFailed: true };
  }
}

/** Persists the threads. Returns false when localStorage refused the write
 *  (quota exceeded, private browsing, etc.) so the caller can say the
 *  comment was not saved instead of showing it as sent. */
function persist(threads: CommentThread[]): boolean {
  if (typeof window === "undefined") return true;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(threads));
    return true;
  } catch {
    return false;
  }
}

/** Canvas comment mode: "Press C, then click anything on the canvas to leave a comment." */
export function useCommentMode() {
  const current = useSyncExternalStore(subscribe, () => state, () => EMPTY);

  useEffect(() => {
    if (hydrated) return;
    hydrated = true;
    const { threads, loadFailed } = readThreads();
    emit({ ...state, threads, loadFailed });
  }, []);

  const setActive = useCallback((active: boolean) => emit({ ...state, active }), []);

  const setFilter = useCallback((filter: CommentFilter) => emit({ ...state, filter }), []);

  /** Starts a new thread, with the first reply as its opening comment.
   *  Returns null when the write was refused, so the opening comment never
   *  shows as sent when it was not saved. */
  const addComment = useCallback(
    (comment: { x: number; y: number; page: string; body: string }): string | null => {
      const id = `${Date.now()}`;
      const thread: CommentThread = {
        id,
        x: comment.x,
        y: comment.y,
        page: comment.page,
        resolved: false,
        unread: true,
        replies: [{ id, author: "You", body: comment.body }],
      };
      const threads = [...state.threads, thread];
      if (!persist(threads)) return null;
      emit({ ...state, threads });
      return id;
    },
    [],
  );

  const removeComment = useCallback((id: string) => {
    const threads = state.threads.filter((thread) => thread.id !== id);
    persist(threads);
    emit({ ...state, threads });
  }, []);

  /** Returns false when the reply was not saved, so the caller can say so
   *  instead of showing it as sent. */
  const reply = useCallback((threadId: string, body: string): boolean => {
    const threads = state.threads.map((thread) =>
      thread.id === threadId
        ? {
            ...thread,
            unread: true,
            replies: [...thread.replies, { id: `${Date.now()}`, author: "You", body }],
          }
        : thread,
    );
    if (!persist(threads)) return false;
    emit({ ...state, threads });
    return true;
  }, []);

  const editReply = useCallback((threadId: string, replyId: string, body: string) => {
    const threads = state.threads.map((thread) =>
      thread.id === threadId
        ? {
            ...thread,
            replies: thread.replies.map((r) => (r.id === replyId ? { ...r, body } : r)),
          }
        : thread,
    );
    persist(threads);
    emit({ ...state, threads });
  }, []);

  // Resolving is how a thread gets addressed, so it clears the unread flag too.
  const resolveThread = useCallback((id: string) => {
    const threads = mapThread(state.threads, id, { resolved: true, unread: false });
    persist(threads);
    emit({ ...state, threads });
  }, []);

  const reopenThread = useCallback((id: string) => {
    const threads = mapThread(state.threads, id, { resolved: false });
    persist(threads);
    emit({ ...state, threads });
  }, []);

  /** "Mark all as read" clears the unread dot on every thread of this page. */
  const markAllRead = useCallback((page?: string) => {
    const threads = state.threads.map((thread) =>
      !page || thread.page === page ? { ...thread, unread: false } : thread,
    );
    persist(threads);
    emit({ ...state, threads });
  }, []);

  const markRead = useCallback((id: string) => {
    const threads = mapThread(state.threads, id, { unread: false });
    persist(threads);
    emit({ ...state, threads });
  }, []);

  return {
    ...current,
    setActive,
    setFilter,
    addComment,
    removeComment,
    reply,
    editReply,
    resolveThread,
    reopenThread,
    markAllRead,
    markRead,
  };
}
