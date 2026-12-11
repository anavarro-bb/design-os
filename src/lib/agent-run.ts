/**
 * The Agent tab's run state machine and tool-result copy.
 *
 * The local "agent" is a deterministic command parser: it matches the text
 * against a few known shapes (radius, spacing, list, read, rules, name chat,
 * element, check, custom component) and reads/writes the system store
 * directly. It never calls a model or any provider. Every string here is the
 * reference's own copy for a state this parser can honestly be in — no
 * streaming, no multi-tab coordination, no daily rate limit, no chat
 * persistence, because none of that exists here.
 *
 * Pure data and pure functions only. No network, no React, no localStorage
 * (that belongs to the client modules that call this one).
 */

import type { ComponentSlug } from "./nav";
import { ICON_SETS } from "./icon-sets-manifest";
import { LINT_RULES } from "./lint-rules";

// ---------------------------------------------------------------------------
// Steps
// ---------------------------------------------------------------------------

export type StepStatus = "done" | "skipped" | "failed" | "running";

/** The system fields a step may write. An array, not just a union, so the
 *  agent tool surface can list them instead of restating them. */
export const MUTABLE_FIELDS = ["radius", "spacing"] as const;
export type MutableField = (typeof MUTABLE_FIELDS)[number];

export type Step = {
  title: string;
  detail: string;
  status?: StepStatus;
  /** Which system-store field this step writes, revealed at the moment the
   *  panel plays this step — so a stop before it is reached leaves the field
   *  untouched. */
  mutates?: MutableField;
  /** This step only still makes sense while that precondition holds; the
   *  panel re-checks it right before running the step, not just at send time. */
  requires?: "lint-page";
};

const LOOKED: Step = { title: "Looked at the canvas", detail: "The canvas as the agent saw it" };
const READ_TOKENS: Step = {
  title: "Read the tokens",
  detail: "Its name, spec and files are in the data block (component).",
};

// ---------------------------------------------------------------------------
// Tool-result copy, verbatim from the reference
// ---------------------------------------------------------------------------

export const AGENT_COPY = {
  busy: "The agent is busy. Try again when it finishes.",
  toolFailed: "The tool failed.",
  toolRequestFailed: "The tool request failed.",
  stoppedByUserBeforeRan: "Stopped by the user before this ran.",
  stoppedBeforeRan: "Stopped before this ran.",
  systemChanged: "Stopped because another system was opened. The changes made up to then are saved.",
  iconsNotAvailable: "set_icons is not available here. Icons are added on the Icons page.",
  iconsAlreadyAsAsked: "Nothing changed: the icons are already as asked.",
  canvasNotOpen:
    "No canvas is open on this page, or it could not be captured. Name a component or a page to render one off screen.",
  canvasOutOfDate: "Canvas out of date",
  notOnCanvas: "Not on the canvas",
  notOnLintPage: "Not on the Lint page",
  skippedNoLongerApplies: "Skipped a step that no longer applies",
  nothingToChange: "Nothing to change.",
  checkFailedNoProblem: "The check failed without naming a problem.",
  componentFailedNoMessage: "The component failed without a message.",
  checkStopped: "The component check was stopped.",
  tooMuchAtOnce: "That is too much at once.",
  giveTargetHint: "Give a component, a block, shared=true, a utility or edited=true.",
  ownProviderAccounts:
    "Run the agent on your own provider accounts. Keys are checked with the provider, stored encrypted, and never shown again.",
  ownProviderAccountsIsPro: "Running the agent on your own API keys is part of Pro.",
  buildCustomComponentPrefix: "Build a custom component: ",
  customComponentsNotAgent: "Changing custom components with the agent is part of Pro.",
  agentStoppedByReload: "The agent stopped here: the page was reloaded or closed before it finished.",
  noReplyFollowUp:
    "This message got no reply: the agent stopped when the page was reloaded or closed. Send a follow-up to continue.",
} as const;

/** "Nothing applied" / "Nothing applied: <reason>" — the reference's shape
 *  for a command the agent understood but could not carry out. */
export function nothingApplied(reason?: string): string {
  return reason ? `Nothing applied: ${reason}` : "Nothing applied";
}

/** "Nothing read" / "Nothing read: <reason>" — same shape, for a read. */
export function nothingRead(reason?: string): string {
  return reason ? `Nothing read: ${reason}` : "Nothing read";
}

/** "Not applied: <reason>" — a refusal that names its reason, distinct from
 *  nothingApplied's shape (used when the agent did look, found a real
 *  problem, and is naming exactly that problem as the reason). */
export function notApplied(reason: string): string {
  return `Not applied: ${reason}`;
}

export type StopReason = "user" | "system";

export function stoppedMessage(reason: StopReason): string {
  return reason === "user" ? AGENT_COPY.stoppedByUserBeforeRan : AGENT_COPY.systemChanged;
}

export function stoppedStepDetail(reason: StopReason): string {
  return reason === "user" ? AGENT_COPY.stoppedByUserBeforeRan : AGENT_COPY.stoppedBeforeRan;
}

// ---------------------------------------------------------------------------
// Command parsing (pure)
// ---------------------------------------------------------------------------

export type Command =
  | { kind: "radius"; value: number }
  | { kind: "spacing"; value: number }
  | { kind: "invalid-radius" }
  | { kind: "invalid-spacing" }
  | { kind: "list-components" }
  | { kind: "list-blocks" }
  | { kind: "read-component"; slug: string }
  | { kind: "read-unresolved" }
  | { kind: "rules" }
  | { kind: "element" }
  | { kind: "name-chat"; title: string }
  | { kind: "icons"; requestedSet: string | null }
  | { kind: "canvas" }
  | { kind: "check" }
  | { kind: "custom-component"; request: string }
  | { kind: "too-long" }
  | { kind: "unknown" };

// shortcut: 500 chars is a real-but-arbitrary cap on one command; raise it if
// a real command shape ever needs more.
export const MAX_MESSAGE_LENGTH = 500;

const RADIUS_RE = /radius\s*(?:to\s*)?([0-9]*\.?[0-9]+)\s*rem/i;
const SPACING_RE = /spacing\s*(?:to\s*)?([0-9]*\.?[0-9]+)\s*rem/i;
const READ_RE = /\bread\b\s+(?:the\s+)?([a-z-]+)/i;
const NAME_RE = /\bname (?:this )?chat\b\s*(.*)/i;
const CUSTOM_COMPONENT_RE = /custom\s+component/i;
const CHECK_RE = /\b(?:lint|check)\b/i;
const ELEMENT_RE = /\belement\b/i;
const ICON_SET_RE = new RegExp(`\\b(${ICON_SETS.join("|")})\\b`, "i");

export function parseCommand(text: string, components: readonly ComponentSlug[]): Command {
  if (text.length > MAX_MESSAGE_LENGTH) return { kind: "too-long" };

  const radius = RADIUS_RE.exec(text);
  if (radius) {
    const value = Number.parseFloat(radius[1]);
    return Number.isFinite(value) && value >= 0 ? { kind: "radius", value } : { kind: "invalid-radius" };
  }

  const spacing = SPACING_RE.exec(text);
  if (spacing) {
    const value = Number.parseFloat(spacing[1]);
    return Number.isFinite(value) && value >= 0 ? { kind: "spacing", value } : { kind: "invalid-spacing" };
  }

  if (/\blist\b.*\bcomponents?\b/i.test(text)) return { kind: "list-components" };
  if (/\blist\b.*\bblocks?\b/i.test(text)) return { kind: "list-blocks" };

  if (CUSTOM_COMPONENT_RE.test(text)) return { kind: "custom-component", request: text };

  const read = READ_RE.exec(text);
  if (read) {
    const slug = read[1].toLowerCase();
    return (components as readonly string[]).includes(slug)
      ? { kind: "read-component", slug }
      : { kind: "read-unresolved" };
  }

  if (CHECK_RE.test(text)) return { kind: "check" };

  if (/\brules?\b/i.test(text)) return { kind: "rules" };
  if (ELEMENT_RE.test(text)) return { kind: "element" };

  const name = NAME_RE.exec(text);
  if (name && name[1].trim()) return { kind: "name-chat", title: name[1].trim() };

  if (/\bicons?\b/i.test(text)) {
    const match = ICON_SET_RE.exec(text);
    return { kind: "icons", requestedSet: match ? match[1].toLowerCase() : null };
  }
  if (/\b(canvas|screenshot|capture)\b/i.test(text)) return { kind: "canvas" };

  return { kind: "unknown" };
}

// ---------------------------------------------------------------------------
// Resolving a command into a reply (pure)
// ---------------------------------------------------------------------------

export type Outcome = "ok" | "declined" | "failed";

export type Resolved = {
  steps: Step[];
  text: string;
  outcome: Outcome;
  /** Overrides stoppedMessage()/stoppedStepDetail() when the user stops this
   *  specific command mid-run — most commands use the generic stop copy,
   *  but a named check has its own. */
  stopLabel?: string;
};

export function resolve(
  command: Command,
  ctx: {
    componentsCount: number;
    blocksCount: number;
    currentRadius: number;
    currentSpacing: number;
    currentIcons: string;
    selectedLayer: { name: string } | null;
    onLintPage: boolean;
  },
): Resolved {
  switch (command.kind) {
    case "radius":
      if (command.value === ctx.currentRadius) {
        return {
          outcome: "ok",
          text: AGENT_COPY.nothingToChange,
          steps: [LOOKED, { title: "Checked the value", detail: "Already set" }],
        };
      }
      return {
        outcome: "ok",
        text: `Set --radius to ${command.value}rem. Every --radius-* step follows.`,
        steps: [
          LOOKED,
          READ_TOKENS,
          { title: "Set tokens", detail: `--radius is ${command.value}rem`, mutates: "radius" },
        ],
      };

    case "spacing":
      if (command.value === ctx.currentSpacing) {
        return {
          outcome: "ok",
          text: AGENT_COPY.nothingToChange,
          steps: [LOOKED, { title: "Checked the value", detail: "Already set" }],
        };
      }
      return {
        outcome: "ok",
        text: `Set --spacing to ${command.value}rem. Every step of the scale follows.`,
        steps: [
          LOOKED,
          READ_TOKENS,
          { title: "Set tokens", detail: `--spacing is ${command.value}rem`, mutates: "spacing" },
        ],
      };

    case "invalid-radius":
    case "invalid-spacing":
      return {
        outcome: "failed",
        text: AGENT_COPY.toolFailed,
        steps: [LOOKED, { title: "Checked the value", detail: "Not a usable number", status: "failed" }],
      };

    case "list-components":
      return {
        outcome: "ok",
        text: `${ctx.componentsCount} components in this system.`,
        steps: [{ title: "Listed the components", detail: `${ctx.componentsCount} in this system` }],
      };

    case "list-blocks":
      return {
        outcome: "ok",
        text: `${ctx.blocksCount} ProBlock categories.`,
        steps: [
          {
            title: "Listed the blocks",
            detail: `${ctx.blocksCount} categories, every block can be edited.`,
          },
        ],
      };

    case "read-component":
      return {
        outcome: "ok",
        text: `${command.slug}: its name, spec, specimen, files and demo are in the data block (component).`,
        steps: [
          { title: "Read a component", detail: command.slug },
          { title: "Read rules", detail: "Looked up rules" },
        ],
      };

    case "read-unresolved":
      return { outcome: "declined", text: nothingRead("give the id or the slug."), steps: [] };

    case "rules":
      return {
        outcome: "ok",
        text: "These rules ship with your system. Agents and developers get an error when they break one.",
        steps: [{ title: "Looked up rules", detail: "Rules of the selected element" }],
      };

    case "element":
      return ctx.selectedLayer
        ? {
            outcome: "ok",
            text: `${ctx.selectedLayer.name}: its slot, tag and classes are what the canvas shows.`,
            steps: [{ title: "Looked at the selected element", detail: ctx.selectedLayer.name }],
          }
        : { outcome: "declined", text: AGENT_COPY.notOnCanvas, steps: [] };

    case "name-chat":
      return { outcome: "ok", text: "Title set.", steps: [{ title: "Named the chat", detail: command.title }] };

    case "icons":
      if (command.requestedSet && command.requestedSet === ctx.currentIcons) {
        return { outcome: "declined", text: AGENT_COPY.iconsAlreadyAsAsked, steps: [] };
      }
      return { outcome: "declined", text: nothingApplied(AGENT_COPY.iconsNotAvailable), steps: [] };

    case "canvas":
      return { outcome: "declined", text: AGENT_COPY.canvasNotOpen, steps: [] };

    case "check": {
      if (!ctx.onLintPage) {
        return { outcome: "declined", text: AGENT_COPY.notOnLintPage, steps: [] };
      }
      const failing = LINT_RULES.filter((rule) => !rule.passes);
      const checkStep: Step = {
        title: "Ran the check",
        detail: "Against this system's lint rules",
        requires: "lint-page",
      };
      if (failing.length === 0) {
        return { outcome: "ok", text: AGENT_COPY.nothingToChange, steps: [LOOKED, checkStep] };
      }
      const stopLabel = AGENT_COPY.checkStopped;
      if (failing.length > 1) {
        return {
          outcome: "failed",
          text: AGENT_COPY.checkFailedNoProblem,
          steps: [LOOKED, { ...checkStep, status: "failed" }],
          stopLabel,
        };
      }
      const [rule] = failing;
      return {
        outcome: "failed",
        text: rule.detail ? notApplied(rule.detail) : AGENT_COPY.componentFailedNoMessage,
        steps: [LOOKED, { ...checkStep, status: "failed" }],
        stopLabel,
      };
    }

    case "custom-component":
      return {
        outcome: "declined",
        text: `${AGENT_COPY.buildCustomComponentPrefix}${command.request} ${AGENT_COPY.customComponentsNotAgent}`,
        steps: [],
      };

    case "too-long":
      return { outcome: "declined", text: AGENT_COPY.tooMuchAtOnce, steps: [] };

    case "unknown":
      return { outcome: "declined", text: AGENT_COPY.giveTargetHint, steps: [] };
  }
}

// ---------------------------------------------------------------------------
// Run state — idle / running / settled, as a small pure store (reducer)
// ---------------------------------------------------------------------------

export type RunState =
  | { kind: "idle" }
  | { kind: "running"; steps: Step[] };

export const IDLE_RUN: RunState = { kind: "idle" };

export type RunEvent =
  | { type: "start" }
  | { type: "step"; step: Step }
  | { type: "settle-step"; step: Step }
  | { type: "settle" };

export function reduceRun(state: RunState, event: RunEvent): RunState {
  switch (event.type) {
    case "start":
      return { kind: "running", steps: [] };
    case "step":
      return { kind: "running", steps: [...(state.kind === "running" ? state.steps : []), event.step] };
    case "settle-step":
      if (state.kind !== "running" || state.steps.length === 0) return state;
      return { kind: "running", steps: [...state.steps.slice(0, -1), event.step] };
    case "settle":
      return IDLE_RUN;
  }
}
