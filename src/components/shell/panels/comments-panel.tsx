"use client";

import { IconCheck, IconMessageCircle, IconRotateClockwise, IconTrash } from "@tabler/icons-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAccount } from "@/lib/account-store";
import { useCommentMode, type CommentFilter } from "@/lib/comment-mode";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { PanelRow, PanelSection } from "./primitives";

const FILTERS: { value: CommentFilter; short: string; label: string }[] = [
  { value: "all", short: "All", label: "Show all comments" },
  { value: "open", short: "Open", label: "Open comments" },
  { value: "resolved", short: "Resolved", label: "Resolved comments" },
];

/** The Comments tab: this page's threads, filterable, matching the canvas pins. */
export function CommentsPanel() {
  const page = usePathname() ?? "/";
  const {
    active,
    setActive,
    threads,
    filter,
    setFilter,
    resolveThread,
    reopenThread,
    removeComment,
    reply,
    markAllRead,
    markRead,
    loadFailed,
  } = useCommentMode();
  const { account } = useAccount();
  const role = account.team?.seats.find((seat) => seat.id === "owner")?.role ?? "owner";
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [view, setView] = useState<"Comments" | "Mentions">("Comments");
  // Which thread's last reply failed to save, so its row can say so instead
  // of showing the reply as sent.
  const [failedReply, setFailedReply] = useState<string | null>(null);
  // The thread whose delete the user is confirming, kept separate from the
  // action itself so the destructive step always goes through AlertDialog.
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);

  const pageThreads = threads.filter((thread) => thread.page === page);
  const unread = pageThreads.filter((thread) => thread.unread).length;
  const visible = pageThreads.filter((thread) => {
    if (filter === "open") return !thread.resolved;
    if (filter === "resolved") return thread.resolved;
    return true;
  });

  const emptyMessage = loadFailed
    ? "The comments did not load"
    : pageThreads.length === 0
      ? "No comments here"
      : filter === "resolved"
        ? "No resolved comments"
        : "No comments yet";

  const sendReply = (threadId: string) => {
    const body = (drafts[threadId] ?? "").trim();
    if (!body) return;
    if (!reply(threadId, body)) {
      setFailedReply(threadId);
      return;
    }
    setFailedReply(null);
    markRead(threadId);
    setDrafts({ ...drafts, [threadId]: "" });
  };

  return (
    <>
      <div className="px-[var(--app-section-pad-x)] pt-[var(--app-section-pad-y)]">
        <h2 className="font-[var(--app-weight-strong)] text-app-fg">Comments</h2>
      </div>

      <PanelSection title="">
        <p className="text-app-fg-subtle">Comments live with a system in your account.</p>
        {!account.signedIn && (
          <>
            <p className="text-app-fg-subtle">Sign in to comment</p>
            <p className="text-app-fg-subtle">Open one of your systems to comment on it.</p>
          </>
        )}
        {account.signedIn && role === "viewer" && (
          <p className="text-app-fg-subtle">Editing is paused. You can still get code and comment.</p>
        )}
        <p className="text-app-fg-subtle">
          Click anything on the canvas to leave a comment on it. Esc leaves comment mode.
        </p>
        <div role="radiogroup" aria-label="Comment view" className="flex gap-0.5">
          {(["Comments", "Mentions"] as const).map((option) => (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={view === option}
              onClick={() => setView(option)}
              className={`h-6 flex-1 rounded-[var(--app-radius-sm)] ${
                view === option
                  ? "bg-app-surface-active font-[var(--app-weight-strong)] text-app-fg-selected"
                  : "bg-app-surface-sunken text-app-fg-muted hover:bg-app-surface-hover"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setActive(!active)}
          aria-pressed={active}
          className={`flex h-7 items-center justify-center gap-1.5 rounded-[var(--app-radius-control)] ${
            active
              ? "bg-app-accent text-app-accent-contrast"
              : "bg-app-surface-sunken text-app-fg hover:bg-app-surface-hover"
          }`}
        >
          <IconMessageCircle size={14} stroke={1.75} />
          Comment on this page
        </button>
      </PanelSection>

      <PanelSection title="">
        <div role="radiogroup" aria-label="Filter comments" className="flex gap-0.5">
          {FILTERS.map((option) => (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={filter === option.value}
              aria-label={option.label}
              onClick={() => setFilter(option.value)}
              className={`h-6 flex-1 rounded-[var(--app-radius-sm)] ${
                filter === option.value
                  ? "bg-app-surface-active font-[var(--app-weight-strong)] text-app-fg-selected"
                  : "bg-app-surface-sunken text-app-fg-muted hover:bg-app-surface-hover"
              }`}
            >
              {option.short}
            </button>
          ))}
        </div>
        <PanelRow label="Unread comments">{unread}</PanelRow>
        <PanelRow label="Pending reviews">{pageThreads.filter((t) => !t.resolved).length}</PanelRow>
        <button
          type="button"
          onClick={() => markAllRead(page)}
          disabled={unread === 0}
          className="h-7 rounded-[var(--app-radius-md)] bg-app-surface-sunken text-app-fg hover:bg-app-surface-hover disabled:opacity-40"
        >
          Mark all as read
        </button>
      </PanelSection>

      <PanelSection title="">
        {view === "Mentions" ? (
          <p className="text-app-fg-subtle">Comments are not available here.</p>
        ) : visible.length === 0 ? (
          <p className="text-app-fg-subtle">{emptyMessage}</p>
        ) : (
          <ul className="grid gap-2">
            {visible.map((thread, index) => {
              const last = thread.replies[thread.replies.length - 1];
              return (
                <li
                  key={thread.id}
                  aria-label="Comment thread"
                  className="grid gap-1 rounded-[var(--app-radius-md)] bg-app-surface-sunken p-2"
                >
                  <div className="flex items-center gap-2">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-app-accent text-app-ui-sm text-app-accent-contrast">
                      {index + 1}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-app-fg">{last.body}</span>
                    {thread.unread && !thread.resolved && (
                      <span aria-label="Unread" className="size-1.5 shrink-0 rounded-full bg-app-accent" />
                    )}
                    <div aria-label="Thread actions" className="flex shrink-0 items-center gap-0.5">
                      <button
                        type="button"
                        onClick={() => (thread.resolved ? reopenThread : resolveThread)(thread.id)}
                        className="grid size-5 shrink-0 place-items-center rounded-[var(--app-radius-sm)] text-app-fg-subtle hover:bg-app-surface-hover hover:text-app-fg"
                      >
                        {thread.resolved ? (
                          <IconRotateClockwise size={12} stroke={2} />
                        ) : (
                          <IconCheck size={12} stroke={2} />
                        )}
                        <span className="sr-only">
                          {thread.resolved ? "Reopen comment" : "Address this comment."}
                        </span>
                      </button>
                      <button
                        type="button"
                        aria-label="Delete thread"
                        title="Delete thread"
                        onClick={() => setPendingDelete(thread.id)}
                        className="grid size-5 shrink-0 place-items-center rounded-[var(--app-radius-sm)] text-app-fg-subtle hover:bg-app-surface-hover hover:text-app-fg"
                      >
                        <IconTrash size={12} stroke={1.75} />
                      </button>
                    </div>
                  </div>
                  <p className="pl-7 text-app-fg-muted">
                    {thread.replies.length} {thread.replies.length === 1 ? "reply" : "replies"}
                  </p>
                  {last ? (
                    <div className="grid gap-1 pl-7">
                      {!thread.unread && <p className="text-app-fg-subtle">Already read</p>}
                      <div className="flex gap-1">
                        <input
                          value={drafts[thread.id] ?? ""}
                          onChange={(event) =>
                            setDrafts({ ...drafts, [thread.id]: event.target.value })
                          }
                          onKeyDown={(event) => {
                            if (event.key !== "Enter") return;
                            sendReply(thread.id);
                          }}
                          aria-label="New comment"
                          placeholder="New comment"
                          className="h-7 min-w-0 flex-1 rounded-[var(--app-radius-md)] bg-app-surface px-2 text-app-fg outline-none placeholder:text-app-fg-subtle"
                        />
                        <button
                          type="button"
                          onClick={() => sendReply(thread.id)}
                          className="h-7 shrink-0 rounded-[var(--app-radius-md)] bg-app-surface px-2 text-app-fg hover:bg-app-surface-hover"
                        >
                          Send reply
                        </button>
                      </div>
                      {failedReply === thread.id && (
                        <p role="alert" className="text-app-danger-text">
                          Comment not saved
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="pl-7 text-app-fg-subtle">This comment is no longer there.</p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </PanelSection>

      <AlertDialog open={pendingDelete !== null} onOpenChange={(open) => !open && setPendingDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete thread</AlertDialogTitle>
            <AlertDialogDescription>
              This removes every reply in this thread. It cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (pendingDelete) removeComment(pendingDelete);
                setPendingDelete(null);
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
