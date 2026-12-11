"use client";

import {
  IconCheck,
  IconDots,
  IconMessageCircle,
  IconPencil,
  IconRotateClockwise,
  IconTrash,
} from "@tabler/icons-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCommentMode, type CommentThread } from "@/lib/comment-mode";

/**
 * Comment mode, as the reference documents it: press C, click anything on the
 * canvas to leave a comment on it, Esc leaves comment mode. Each pin holds a
 * comment thread, scoped to the page it was left on.
 */
export function CommentLayer() {
  const page = usePathname() ?? "/";
  const {
    active, setActive, threads, addComment, reply, editReply, removeComment, resolveThread,
    reopenThread,
  } = useCommentMode();
  const [draft, setDraft] = useState<{ x: number; y: number } | null>(null);
  const [text, setText] = useState("");
  const [openActions, setOpenActions] = useState<string | null>(null);
  const [editing, setEditing] = useState<{ threadId: string; replyId: string; body: string } | null>(
    null,
  );
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      if (target?.isContentEditable) return;
      if (event.key === "c" || event.key === "C") setActive(!active);
      if (event.key === "Escape") setActive(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, setActive]);

  const pageThreads = threads.filter((thread) => thread.page === page);

  const postReply = (thread: CommentThread) => {
    const body = (replyDrafts[thread.id] ?? "").trim();
    if (!body) return;
    reply(thread.id, body);
    setReplyDrafts((drafts) => ({ ...drafts, [thread.id]: "" }));
  };

  return (
    <>
      {pageThreads.map((thread, index) => (
        <div
          key={thread.id}
          style={{ left: thread.x, top: thread.y }}
          className="pointer-events-auto absolute z-30 -translate-x-1/2 -translate-y-full"
        >
          <div
            role="group"
            aria-label="Comment thread"
            className="w-64 rounded-[var(--app-radius-popup)] bg-app-surface p-2 shadow-[var(--app-shadow-overlay)]"
          >
            <div className="flex items-center gap-2">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-app-accent text-app-ui-sm text-app-accent-contrast">
                {index + 1}
              </span>
              <div className="flex min-w-0 flex-1 items-center gap-1.5">
                {thread.resolved ? (
                  <span className="rounded-[var(--app-radius-chip)] bg-app-surface-sunken px-1.5 py-px text-app-ui-sm text-app-fg-muted">
                    Resolved
                  </span>
                ) : (
                  thread.unread && (
                    <span aria-label="Unread" className="size-1.5 rounded-full bg-app-accent" />
                  )
                )}
              </div>
              <div className="relative shrink-0">
                <button
                  type="button"
                  aria-label="Comment actions"
                  aria-expanded={openActions === thread.id}
                  onClick={() => setOpenActions(openActions === thread.id ? null : thread.id)}
                  className="grid size-5 place-items-center rounded-[var(--app-radius-sm)] text-app-fg-subtle hover:bg-app-surface-hover hover:text-app-fg"
                >
                  <IconDots size={14} stroke={2} />
                </button>
                {openActions === thread.id && (
                  <div className="absolute top-6 right-0 z-10 w-40 rounded-[var(--app-radius-md)] bg-app-surface p-1 shadow-[var(--app-shadow-overlay)]">
                    <button
                      type="button"
                      onClick={() => {
                        const first = thread.replies[0];
                        setEditing({ threadId: thread.id, replyId: first.id, body: first.body });
                        setOpenActions(null);
                      }}
                      className="flex h-7 w-full items-center gap-1.5 rounded-[var(--app-radius-sm)] px-2 text-app-fg hover:bg-app-surface-hover"
                    >
                      <IconPencil size={13} stroke={2} />
                      Edit comment
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        (thread.resolved ? reopenThread : resolveThread)(thread.id);
                        setOpenActions(null);
                      }}
                      className="flex h-7 w-full items-center gap-1.5 rounded-[var(--app-radius-sm)] px-2 text-app-fg hover:bg-app-surface-hover"
                    >
                      {thread.resolved ? (
                        <IconRotateClockwise size={13} stroke={2} />
                      ) : (
                        <IconCheck size={13} stroke={2} />
                      )}
                      {thread.resolved ? "Reopen comment" : "Address this comment."}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        removeComment(thread.id);
                        setOpenActions(null);
                      }}
                      className="flex h-7 w-full items-center gap-1.5 rounded-[var(--app-radius-sm)] px-2 text-app-danger-text hover:bg-app-surface-hover"
                    >
                      <IconTrash size={13} stroke={2} />
                      Remove the comment
                    </button>
                  </div>
                )}
              </div>
            </div>

            <ul className="mt-1.5 grid gap-1.5">
              {thread.replies.map((r) =>
                editing?.threadId === thread.id && editing.replyId === r.id ? (
                  <li key={r.id}>
                    <textarea
                      autoFocus
                      rows={2}
                      value={editing.body}
                      onChange={(event) => setEditing({ ...editing, body: event.target.value })}
                      aria-label="Edit comment"
                      className="w-full resize-none rounded-[var(--app-radius-md)] bg-app-surface-sunken p-2 text-app-fg outline-none"
                    />
                    <div className="mt-1 flex justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEditing(null)}
                        className="h-6 rounded-[var(--app-radius-control)] px-2 text-app-fg hover:bg-app-surface-hover"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={!editing.body.trim()}
                        onClick={() => {
                          editReply(thread.id, r.id, editing.body.trim());
                          setEditing(null);
                        }}
                        className="h-6 rounded-[var(--app-radius-control)] bg-app-accent px-2 font-[var(--app-weight-strong)] text-app-accent-contrast disabled:opacity-40"
                      >
                        Save
                      </button>
                    </div>
                  </li>
                ) : (
                  <li key={r.id} className="text-app-fg">
                    <span className="font-[var(--app-weight-strong)]">{r.author}:</span> {r.body}
                  </li>
                ),
              )}
            </ul>

            <div className="mt-1.5 flex items-start gap-1.5">
              <textarea
                rows={1}
                value={replyDrafts[thread.id] ?? ""}
                onChange={(event) =>
                  setReplyDrafts((drafts) => ({ ...drafts, [thread.id]: event.target.value }))
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    postReply(thread);
                  }
                }}
                placeholder="Add a comment"
                aria-label="Add a comment"
                className="w-full resize-none rounded-[var(--app-radius-md)] bg-app-surface-sunken p-1.5 text-app-fg outline-none placeholder:text-app-fg-subtle"
              />
              <button
                type="button"
                disabled={!(replyDrafts[thread.id] ?? "").trim()}
                onClick={() => postReply(thread)}
                className="h-7 shrink-0 rounded-[var(--app-radius-control)] bg-app-accent px-2 font-[var(--app-weight-strong)] text-app-accent-contrast disabled:opacity-40"
              >
                Post comment
              </button>
            </div>
          </div>
        </div>
      ))}

      {active && (
        <div
          className="absolute inset-0 z-20 cursor-crosshair"
          onClick={(event) => {
            const box = event.currentTarget.getBoundingClientRect();
            setDraft({ x: event.clientX - box.left, y: event.clientY - box.top });
          }}
        >
          <p className="absolute inset-x-0 top-3 mx-auto w-fit rounded-[var(--app-radius-full)] bg-app-accent px-3 py-1 text-app-accent-contrast">
            <IconMessageCircle size={12} stroke={2} className="mr-1 inline" />
            Press C, then click anything on the canvas to leave a comment. Esc leaves comment mode.
          </p>
        </div>
      )}

      {draft && (
        <div
          style={{ left: draft.x, top: draft.y }}
          className="absolute z-40 w-56 -translate-x-1/2 rounded-[var(--app-radius-popup)] bg-app-surface p-2 shadow-[var(--app-shadow-overlay)]"
        >
          <textarea
            autoFocus
            rows={3}
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Add a comment"
            aria-label="Add a comment"
            className="w-full resize-none rounded-[var(--app-radius-md)] bg-app-surface-sunken p-2 text-app-fg outline-none placeholder:text-app-fg-subtle"
          />
          <div className="mt-1.5 flex justify-end gap-1.5">
            <button
              type="button"
              onClick={() => {
                setDraft(null);
                setText("");
              }}
              className="h-7 rounded-[var(--app-radius-control)] px-2.5 text-app-fg hover:bg-app-surface-hover"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!text.trim()}
              onClick={() => {
                addComment({ x: draft.x, y: draft.y, page, body: text.trim() });
                setDraft(null);
                setText("");
              }}
              className="h-7 rounded-[var(--app-radius-control)] bg-app-accent px-2.5 font-[var(--app-weight-strong)] text-app-accent-contrast disabled:opacity-40"
            >
              Post comment
            </button>
          </div>
        </div>
      )}
    </>
  );
}
