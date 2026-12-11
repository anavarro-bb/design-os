"use client";

import {
  IconAlertTriangle,
  IconArrowUp,
  IconBan,
  IconCircleCheck,
  IconLoader2,
  IconPlayerStopFilled,
  IconPlus,
  IconTrash,
} from "@tabler/icons-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  AGENT_COPY,
  IDLE_RUN,
  parseCommand,
  reduceRun,
  resolve,
  stoppedMessage,
  stoppedStepDetail,
  type RunState,
  type Step,
  type StopReason,
} from "@/lib/agent-run";
import { useAgentChats } from "@/lib/agent-chats";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Trace, TraceDescription, TraceIcon, TraceLine, TraceTitle } from "@/components/ui/trace";
import { useLayerSelection } from "@/lib/layer-selection";
import { COMPONENTS } from "@/lib/nav";
import { PROBLOCK_CATEGORIES } from "@/lib/problocks-manifest";
import { useSystem } from "@/lib/system-store";
import { AgentToolSurface } from "./agent-tool-surface";
import { PanelSection } from "./primitives";

type Turn = { id: number; from: "you" | "agent"; text: string; steps?: Step[] };

const STEP_DELAY_MS = 220;
const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

/** A run in flight is mirrored here so a reload (or tab close) can be told
 *  apart from a run that simply finished — localStorage survives both,
 *  React state survives neither. Cleared the moment a turn settles. */
const PENDING_RUN_KEY = "manager:agent-pending-run";
type PendingRun = { text: string; steps: Step[] };

function readPendingRun(): PendingRun | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(PENDING_RUN_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PendingRun>;
    return typeof parsed.text === "string" && Array.isArray(parsed.steps)
      ? { text: parsed.text, steps: parsed.steps }
      : null;
  } catch {
    return null;
  }
}

function writePendingRun(run: PendingRun | null) {
  if (typeof window === "undefined") return;
  try {
    if (run) window.localStorage.setItem(PENDING_RUN_KEY, JSON.stringify(run));
    else window.localStorage.removeItem(PENDING_RUN_KEY);
  } catch {
    // Best-effort: a write failure here just means a reload won't recover this run.
  }
}

/** The icon and Trace status for one step, shared between the live run and
 *  past turns so a stopped or failed step reads the same way either place. */
function stepIcon(status: Step["status"]) {
  if (status === "failed") return <IconAlertTriangle />;
  if (status === "skipped") return <IconBan />;
  if (status === "running") return <IconLoader2 className="animate-spin" />;
  return <IconCircleCheck />;
}

function traceStatus(status: Step["status"]): "error" | "pending" | "running" | undefined {
  if (status === "failed") return "error";
  if (status === "skipped") return "pending";
  if (status === "running") return "running";
  return undefined;
}

function StepsTrace({ steps }: { steps: Step[] }) {
  if (steps.length === 0) return null;
  return (
    <Trace className="mt-2">
      {steps.map((step, i) => (
        <TraceLine key={`${step.title}-${i}`} status={traceStatus(step.status)}>
          <TraceIcon>{stepIcon(step.status)}</TraceIcon>
          <TraceTitle>
            {step.title}
            {step.status === "running" ? "…" : ""}
          </TraceTitle>
          <TraceDescription>{step.detail}</TraceDescription>
        </TraceLine>
      ))}
    </Trace>
  );
}

/** The chat list beside the thread: names only, kept in localStorage. This
 *  clone does not persist each chat's messages, so switching chats starts
 *  the thread over — the caption below says so rather than imply otherwise. */
function ChatBar({
  activeId,
  onSelect,
  onNew,
  onDelete,
  chats,
  loadError,
  actionError,
}: {
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: () => void;
  chats: { id: string; title: string }[];
  loadError: string | null;
  actionError: string | null;
}) {
  const active = chats.find((c) => c.id === activeId);
  return (
    <div className="shrink-0 border-b border-app-line px-2 py-1.5">
      <div className="flex items-center gap-1">
        <select
          aria-label="Chats"
          value={activeId ?? ""}
          onChange={(event) => event.target.value && onSelect(event.target.value)}
          className="h-7 min-w-0 flex-1 rounded-[var(--app-radius-md)] bg-app-surface-sunken px-1.5 text-app-fg outline-none"
        >
          {chats.length === 0 && <option value="">No chats yet</option>}
          {chats.map((chat) => (
            <option key={chat.id} value={chat.id}>
              {chat.title}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={onNew}
          aria-label="New chat"
          title="New chat"
          className="grid size-7 shrink-0 place-items-center rounded-[var(--app-radius-md)] text-app-fg-subtle hover:bg-app-surface-hover hover:text-app-fg"
        >
          <IconPlus size={14} stroke={1.75} />
        </button>
        <AlertDialog>
          <AlertDialogTrigger
            render={
              <button
                type="button"
                disabled={!active}
                aria-label="Delete chat"
                title="Delete chat"
                className="grid size-7 shrink-0 place-items-center rounded-[var(--app-radius-md)] text-app-fg-subtle hover:bg-app-surface-hover hover:text-app-fg disabled:opacity-40"
              >
                <IconTrash size={14} stroke={1.75} />
              </button>
            }
          />
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete this chat?</AlertDialogTitle>
              <AlertDialogDescription>
                This removes &quot;{active?.title}&quot; from this browser. It was never saved
                anywhere else.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={onDelete}>Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
      <p className="mt-1 text-app-fg-subtle">Chats are names only here; switching one starts the thread over.</p>
      {loadError && <p className="mt-1 text-app-danger-text">{loadError}</p>}
      {actionError && <p className="mt-1 text-app-danger-text">{actionError}</p>}
    </div>
  );
}

/** The Agent tab: a thread plus the steps it took, as the reference describes it.
 *  This agent runs locally on parsed commands — radius, spacing, list, read,
 *  rules, name chat — never a model or provider call. */
export function AgentPanel() {
  const { update, system } = useSystem();
  const { chats, loadError, create, rename, remove, select } = useAgentChats();
  const { selected } = useLayerSelection();
  const pathname = usePathname();
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [chatActionError, setChatActionError] = useState<string | null>(null);

  // A run interrupted by a reload (or tab close) never gets to call
  // finishTurn, so the key it wrote is still there on the next mount — read
  // once (pure), then consumed by the effect below (a side effect only, no
  // setState, so it stays clear of react-hooks/set-state-in-effect).
  const [pendingRun] = useState<PendingRun | null>(() => readPendingRun());
  useEffect(() => {
    writePendingRun(null);
  }, []);

  const [turns, setTurns] = useState<Turn[]>(() => {
    if (!pendingRun) return [];
    const you: Turn = { id: Date.now(), from: "you", text: pendingRun.text };
    return pendingRun.steps.length > 0
      ? [you, { id: Date.now() + 1, from: "agent", text: AGENT_COPY.agentStoppedByReload, steps: pendingRun.steps }]
      : [you];
  });
  const recoveryNote = pendingRun && pendingRun.steps.length === 0 ? AGENT_COPY.noReplyFollowUp : null;

  const [draft, setDraft] = useState("");
  const [run, setRun] = useState<RunState>(IDLE_RUN);

  // A stop request and the system/page this turn started on, kept as refs so
  // the in-flight step loop (a plain async function, not an effect) can read
  // the latest value without a stale closure.
  const stopRef = useRef<{ requested: boolean; reason: StopReason | null }>({
    requested: false,
    reason: null,
  });
  const systemIdRef = useRef(system.id);
  const systemRef = useRef(system);
  const pathnameRef = useRef(pathname);
  useEffect(() => {
    systemIdRef.current = system.id;
    systemRef.current = system;
  }, [system]);
  useEffect(() => {
    pathnameRef.current = pathname;
  }, [pathname]);

  const finishTurn = (userText: string, replyText: string, steps: Step[]) => {
    writePendingRun(null);
    setRun(IDLE_RUN);
    setTurns((t) => [
      ...t,
      { id: Date.now(), from: "you", text: userText },
      { id: Date.now() + 1, from: "agent", text: replyText, steps },
    ]);
  };

  const runTurn = async (text: string) => {
    const command = parseCommand(text, COMPONENTS);
    const resolved = resolve(command, {
      componentsCount: COMPONENTS.length,
      blocksCount: PROBLOCK_CATEGORIES.length,
      currentRadius: system.radius,
      currentSpacing: system.spacing,
      currentIcons: system.icons,
      selectedLayer: selected ? { name: selected.name } : null,
      onLintPage: pathname === "/brand/lint",
    });

    // The existing "name chat" command (agent-run.ts) only ever returned a
    // reply; here it does the real thing — rename the open chat, or start
    // one if none is open yet — and the chat store's own copy covers a
    // refused write without displacing the command's own reply.
    if (command.kind === "name-chat") {
      const result = activeChatId ? rename(activeChatId, command.title) : create(command.title);
      if (result.ok) {
        setChatActionError(null);
        if (!activeChatId) setActiveChatId(result.id);
      } else {
        setChatActionError(result.reason);
      }
    }

    writePendingRun({ text, steps: [] });
    stopRef.current = { requested: false, reason: null };
    const startSystemId = system.id;
    const startRadius = system.radius;
    const startSpacing = system.spacing;
    setRun((r) => reduceRun(r, { type: "start" }));

    const revealed: Step[] = [];
    for (const step of resolved.steps) {
      setRun((r) => reduceRun(r, { type: "step", step: { ...step, status: "running" } }));
      await wait(STEP_DELAY_MS);

      const reason: StopReason | null = stopRef.current.requested
        ? stopRef.current.reason
        : systemIdRef.current !== startSystemId
          ? "system"
          : null;

      if (reason) {
        const tail = resolved.steps.slice(revealed.length).map((s) => ({
          ...s,
          detail: stoppedStepDetail(reason),
          status: "skipped" as const,
        }));
        finishTurn(text, resolved.stopLabel ?? stoppedMessage(reason), [...revealed, ...tail]);
        return;
      }

      // A step gated on the Lint page re-checks that precondition right
      // before it runs — a page change mid-run (not just mid-send) skips it
      // instead of running it stale.
      if (step.requires === "lint-page" && pathnameRef.current !== "/brand/lint") {
        const tail = resolved.steps.slice(revealed.length).map((s) => ({
          ...s,
          detail: AGENT_COPY.skippedNoLongerApplies,
          status: "skipped" as const,
        }));
        finishTurn(text, AGENT_COPY.notOnLintPage, [...revealed, ...tail]);
        return;
      }

      if (step.mutates === "radius" && command.kind === "radius") {
        if (systemRef.current.radius !== startRadius) {
          finishTurn(text, AGENT_COPY.canvasOutOfDate, [
            ...revealed,
            { ...step, status: "failed", detail: AGENT_COPY.canvasOutOfDate },
          ]);
          return;
        }
        try {
          update({ radius: command.value });
        } catch {
          finishTurn(text, AGENT_COPY.toolRequestFailed, [
            ...revealed,
            { ...step, status: "failed", detail: AGENT_COPY.toolRequestFailed },
          ]);
          return;
        }
      }
      if (step.mutates === "spacing" && command.kind === "spacing") {
        if (systemRef.current.spacing !== startSpacing) {
          finishTurn(text, AGENT_COPY.canvasOutOfDate, [
            ...revealed,
            { ...step, status: "failed", detail: AGENT_COPY.canvasOutOfDate },
          ]);
          return;
        }
        try {
          update({ spacing: command.value });
        } catch {
          finishTurn(text, AGENT_COPY.toolRequestFailed, [
            ...revealed,
            { ...step, status: "failed", detail: AGENT_COPY.toolRequestFailed },
          ]);
          return;
        }
      }

      revealed.push(step);
      setRun((r) => reduceRun(r, { type: "settle-step", step }));
      writePendingRun({ text, steps: revealed });
    }

    finishTurn(text, resolved.text, revealed);
  };

  const send = () => {
    const text = draft.trim();
    if (!text || run.kind === "running") return;
    setDraft("");
    void runTurn(text);
  };

  const stop = () => {
    stopRef.current = { requested: true, reason: "user" };
  };

  const handleNewChat = () => {
    const result = create();
    if (result.ok) {
      setChatActionError(null);
      setActiveChatId(result.id);
      setTurns([]);
    } else {
      setChatActionError(result.reason);
    }
  };

  const handleSelectChat = (id: string) => {
    const result = select(id);
    if (result.ok) {
      setChatActionError(null);
      setActiveChatId(id);
      setTurns([]);
    } else {
      setChatActionError(result.reason);
    }
  };

  const handleDeleteChat = () => {
    if (!activeChatId) return;
    const result = remove(activeChatId);
    if (result.ok) {
      setChatActionError(null);
      setActiveChatId(null);
      setTurns([]);
    } else {
      setChatActionError(result.reason);
    }
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <ChatBar
        activeId={activeChatId}
        onSelect={handleSelectChat}
        onNew={handleNewChat}
        onDelete={handleDeleteChat}
        chats={chats}
        loadError={loadError}
        actionError={chatActionError}
      />
      <div className="min-h-0 flex-1 overflow-y-auto">
        {turns.length === 0 && run.kind === "idle" ? (
          <PanelSection title="Start prompting">
            <p className="text-app-fg-muted">
              Ask for a token change in plain words. The Agent tab&apos;s steps: a line per step,
              folding open to what it did.
            </p>
            <p className="text-app-fg-subtle">
              This agent runs locally on parsed commands, not a model: it only does what the
              patterns above describe.
            </p>
            <div className="mt-1 flex items-center justify-between gap-3 rounded-[var(--app-radius-md)] bg-app-surface-sunken p-2">
              <div className="min-w-0">
                <p className="text-app-fg-muted">Bring your own provider</p>
                <p className="text-app-fg-subtle">{AGENT_COPY.ownProviderAccounts}</p>
              </div>
              <button
                type="button"
                disabled
                aria-disabled="true"
                title={AGENT_COPY.ownProviderAccountsIsPro}
                className="shrink-0 rounded-[var(--app-radius-md)] bg-app-surface px-2 py-1 text-app-fg-subtle opacity-50"
              >
                Connect
              </button>
            </div>
          </PanelSection>
        ) : (
          <div className="flex flex-col gap-2 p-[var(--app-section-pad-x)]">
            {turns.map((turn) => (
              <div key={turn.id} className="preview">
                <Bubble variant={turn.from === "you" ? "default" : "muted"}>
                  <BubbleContent>{turn.text}</BubbleContent>
                </Bubble>
                {turn.steps && <StepsTrace steps={turn.steps} />}
              </div>
            ))}
            {run.kind === "running" && (
              <div className="preview">
                <Bubble variant="muted">
                  <BubbleContent>…</BubbleContent>
                </Bubble>
                <StepsTrace steps={run.steps} />
              </div>
            )}
            {recoveryNote && <p className="text-app-fg-subtle">{recoveryNote}</p>}
            {!recoveryNote && run.kind === "idle" && turns.length > 0 && (
              <p className="text-app-fg-subtle">Agent finished. The reply ended.</p>
            )}
          </div>
        )}
        <AgentToolSurface />
      </div>

      <div className="shrink-0 border-t border-app-line p-2">
        {run.kind === "running" && <p className="px-1 pb-1 text-app-fg-subtle">{AGENT_COPY.busy}</p>}
        <div className="flex items-end gap-1.5 rounded-[var(--app-radius-control)] bg-app-surface-sunken p-1.5">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            rows={2}
            disabled={run.kind === "running"}
            aria-label="Ask agent"
            placeholder="Set the radius to 1rem"
            className="min-h-0 w-full resize-none bg-transparent px-1 text-app-fg outline-none placeholder:text-app-fg-subtle disabled:opacity-60"
          />
          {run.kind === "running" ? (
            <button
              type="button"
              onClick={stop}
              aria-label="Stop"
              className="grid size-7 shrink-0 place-items-center rounded-[var(--app-radius-md)] bg-app-surface text-app-fg hover:bg-app-surface-hover"
            >
              <IconPlayerStopFilled size={14} stroke={1.75} />
            </button>
          ) : (
            <button
              type="button"
              onClick={send}
              disabled={!draft.trim()}
              aria-label="Send"
              className="grid size-7 shrink-0 place-items-center rounded-[var(--app-radius-md)] bg-app-accent text-app-accent-contrast disabled:opacity-40"
            >
              <IconArrowUp size={16} stroke={1.75} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
