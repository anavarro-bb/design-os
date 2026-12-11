/**
 * The tool surface an external agent drives this design system through, and
 * the URLs it reads.
 *
 * There is no model and no agent runtime behind this app, so the half that can
 * be real is the surface itself. Every entry below is derived from the module
 * that actually implements the operation — the registry builder's own token
 * groups, the fields a run may write (MUTABLE_FIELDS), the icon-set manifest,
 * the component list — so the list cannot drift from the code it describes.
 *
 * Pure data and pure functions only, like agent-run.ts: nothing here may come
 * from system-store.ts, so a route handler or a check script can import it.
 */

import { AGENT_COPY, MUTABLE_FIELDS, nothingApplied, nothingRead } from "./agent-run";
import { buildAgentRegistry } from "./agent-export";
import { ICON_SETS } from "./icon-sets-manifest";
import { LINT_MANIFEST_DESCRIPTION } from "./lint-rules";
import { COMPONENTS } from "./nav";
import { DEFAULT_SYSTEM, type SystemState } from "./system-defaults";
import { encode } from "./system-token";

export type AgentToolArg = {
  name: string;
  /** The type the implementation accepts, as it would be written. */
  type: string;
  required: boolean;
  /** The closed set of values, when the implementation has one. */
  values?: readonly string[];
};

export type AgentTool = {
  /** The name a tool result names it by. */
  name: string;
  /** The reference's own label for the operation, for the ones it labels. */
  title?: string;
  effect: "reads" | "writes";
  /** What it reads or writes, counted from the data it actually touches. */
  target: string;
  args: AgentToolArg[];
  /** What it answers instead of running, when it cannot run as things stand. */
  refusal?: string;
};

/** `{ radius?: number, spacing?: number }` — one tool's arguments, written out. */
export function argSignature(args: AgentToolArg[]): string {
  if (args.length === 0) return "{}";
  return `{ ${args.map((arg) => `${arg.name}${arg.required ? "" : "?"}: ${arg.type}`).join(", ")} }`;
}

/** The closed sets among a tool's arguments, for the full list behind the row. */
export function argValues(args: AgentToolArg[]): string {
  return args
    .filter((arg) => arg.values)
    .map((arg) => `${arg.name}: ${arg.values?.join(", ")}`)
    .join("\n");
}

/**
 * Every tool this system exposes, for `system` as it stands. `componentSlug`
 * is the component the current page names, which is what a read resolves its
 * id or slug from — null on a page that names none.
 */
export function buildAgentTools(
  system: SystemState,
  ctx: { componentSlug: string | null },
): AgentTool[] {
  // The registry's first item is the registry:theme one, built from the same
  // token groups a read of the foundation hands back — so counting its own
  // cssVars is counting what the tool returns, not a parallel guess at it.
  const cssVars = buildAgentRegistry(system).items[0]?.cssVars;
  const shared = Object.keys(cssVars?.theme ?? {}).length;
  const light = Object.keys(cssVars?.light ?? {}).length;
  const dark = Object.keys(cssVars?.dark ?? {}).length;

  return [
    {
      name: "get_foundation",
      title: "Read the foundation",
      effect: "reads",
      target: `${shared + light + dark} tokens — ${shared} shared, ${light} light, ${dark} dark`,
      args: [
        { name: "theme", type: '"light" | "dark"', required: false, values: ["light", "dark"] },
      ],
    },
    {
      name: "set_foundation",
      title: "Set the foundation",
      effect: "writes",
      target: `${system.name}, in this browser's storage`,
      args: MUTABLE_FIELDS.map((field) => ({
        name: field,
        type: typeof DEFAULT_SYSTEM[field],
        required: false,
      })),
    },
    {
      name: "set_icons",
      effect: "writes",
      target: `the system's icon set — ${system.icons}, one of ${ICON_SETS.length}`,
      args: [{ name: "set", type: "string", required: true, values: ICON_SETS }],
      // resolve()'s icons case declines wherever it is called from, so this
      // tool's refusal holds on every page of this surface.
      refusal: nothingApplied(AGENT_COPY.iconsNotAvailable),
    },
    {
      name: "read_component",
      effect: "reads",
      target: ctx.componentSlug
        ? `/usage/${ctx.componentSlug}`
        : `one of ${COMPONENTS.length} components`,
      args: [{ name: "slug", type: "string", required: true, values: COMPONENTS }],
      ...(ctx.componentSlug ? {} : { refusal: nothingRead("give the id or the slug.") }),
    },
  ];
}

export type AgentEndpoint = { path: string; description: string };

/**
 * The URLs an agent hits. The two token ones carry the system in the token
 * itself, so they answer for the system as it is edited right now; the static
 * two only ever answer for DEFAULT_SYSTEM (see /registry.json's own route).
 */
export function agentEndpoints(system: SystemState): AgentEndpoint[] {
  const token = encode(system);
  return [
    {
      path: "/registry.json",
      description: "The shadcn registry manifest an agent installs from.",
    },
    { path: "/lint.json", description: LINT_MANIFEST_DESCRIPTION },
    {
      path: `/registry/${token}`,
      description: "The same manifest, for this system as it is edited right now.",
    },
    {
      path: `/s/${token}`,
      description: "This system as a page, rendered from that same token.",
    },
  ];
}
