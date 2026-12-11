import { classesFor, utilityCount } from "./component-classes";
import { statesFor } from "./component-states";
import { COMPONENTS, titleize } from "./nav";
import { DEFAULT_SYSTEM, RADIUS_STEPS, systemVars, type SystemState } from "./system-defaults";
import { encode } from "./system-token";

/** The system the static routes publish: the app's own defaults. An edited
 *  system lives in the browser, so it has no URL of its own. */
export const DEFAULT_AGENT_SYSTEM: SystemState = DEFAULT_SYSTEM;

export type AgentRegistryItem = {
  name: string;
  type: "registry:ui" | "registry:theme";
  title: string;
  description?: string;
  cssVars?: {
    theme: Record<string, string>;
    light: Record<string, string>;
    dark: Record<string, string>;
  };
};

export type AgentRegistry = {
  $schema: string;
  name: string;
  homepage: string;
  items: AgentRegistryItem[];
};

/** Same derivation registry-export.ts uses for the style's own item: the base
 *  radius plus each --radius-* step, and the other theme-level scalars. */
/** Every token the preview scope resolves, split the way a shadcn registry
 *  wants it: a value that is the same in both themes is a theme token, and one
 *  that differs belongs to light and dark. Deriving this from systemVars is
 *  what keeps the published palette in step with the editor. */
function tokenGroups(system: SystemState) {
  const light = systemVars(system, "light");
  const dark = systemVars(system, "dark");
  const theme: Record<string, string> = {};
  const lightVars: Record<string, string> = {};
  const darkVars: Record<string, string> = {};

  for (const [name, value] of Object.entries(light)) {
    const token = name.replace(/^--/, "");
    if (dark[name] === value) theme[token] = value;
    else lightVars[token] = value;
  }
  for (const [name, value] of Object.entries(dark)) {
    if (light[name] === value) continue;
    darkVars[name.replace(/^--/, "")] = value;
  }
  for (const { token, factor } of RADIUS_STEPS) {
    theme[token.replace("--", "")] = `${+(system.radius * factor).toFixed(3)}rem`;
  }
  return { theme, light: lightVars, dark: darkVars };
}

/**
 * The full agent-facing registry: a shadcn registry.json manifest listing
 * every component this system ships (registry:ui) plus one registry:theme
 * item carrying the system's token values. Pure function of `system`, so the
 * same system always serializes to the same bytes.
 */
export function buildAgentRegistry(system: SystemState): AgentRegistry {
  return {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: system.slug,
    homepage: `https://manager.local/s/${system.slug}`,
    items: [
      {
        name: system.slug,
        type: "registry:theme",
        title: system.name,
        description: `${system.style} · ${system.baseColor} · ${system.icons}`,
        cssVars: tokenGroups(system),
      },
      ...COMPONENTS.map((name) => {
        // What an agent needs to use the component correctly: the utilities it
        // always carries, what each variant and size adds on top, the states
        // it responds to, and where to read its real usage.
        const classes = classesFor(name);
        return {
          name,
          type: "registry:ui" as const,
          title: titleize(name),
          meta: {
            usage: `/usage/${name}`,
            states: statesFor(name),
            ...(classes
              ? {
                  base: classes.base,
                  axes: classes.groups,
                  utilities: utilityCount(name),
                }
              : {}),
          },
        };
      }),
    ],
  };
}

export const agentRegistryJson = (system: SystemState): string =>
  JSON.stringify(buildAgentRegistry(system), null, 2);

/** The route is static (see registry.json/route.ts), so the command never varies by system. */
export const agentInstallCommand = (): string =>
  "pnpm dlx shadcn@latest add https://manager.local/registry.json";

/** The same install, for the system as it is edited right now: /registry.json
 *  can only ever serve DEFAULT_SYSTEM (no server-side store), while
 *  /registry/<token> decodes back to exactly these edits. */
export const systemInstallCommand = (system: SystemState): string =>
  `pnpm dlx shadcn@latest add https://manager.local/registry/${encode(system)}`;

/**
 * llms.txt: a plain-text brief for a coding agent — the tokens, the derived
 * scale, the component list, and the rules the agent must follow so its
 * output matches the system (tokens not raw values, the scale not arbitrary
 * sizes). Pure function of `system`.
 */
export function buildLlmsTxt(system: SystemState): string {
  const radiusLines = RADIUS_STEPS.map(
    ({ token, factor }) => `  ${token}: ${+(system.radius * factor).toFixed(3)}rem`,
  ).join("\n");

  const overrides = [
    ...Object.keys(system.light).map((t) => `${t} (light)`),
    ...Object.keys(system.dark).map((t) => `${t} (dark)`),
  ];

  return [
    `# ${system.name}`,
    "",
    `Design system export for coding agents. Style: ${system.style}. Base colour: ${system.baseColor}. Accent: ${system.accent}. Icons: ${system.icons}.`,
    "",
    "## Endpoints",
    "/registry.json  the registry manifest",
    "/llms.txt       this brief",
    "/lint.json      the lint rules an agent must satisfy",
    "/usage/<name>   one component's canonical usage source",
    "",
    "## Install",
    agentInstallCommand(),
    "",
    "## Tokens",
    `--radius: ${system.radius}rem (every --radius-* step below derives from it)`,
    radiusLines,
    `--spacing: ${system.spacing}rem (Tailwind's spacing scale multiplier)`,
    `--tracking-normal: ${system.tracking}em`,
    `--shadow-color: ${system.shadowColor}, opacity ${system.shadowOpacity}, blur ${system.shadowBlur}px, spread ${system.shadowSpread}px, offset ${system.shadowOffsetX}px ${system.shadowOffsetY}px`,
    "",
    "## Typography",
    `Body: ${system.bodyFont}. Heading: ${system.headingFont}. Mono: ${system.monoFont}.`,
    "",
    "## Token overrides on top of the style",
    overrides.length > 0 ? overrides.join("\n") : "None. Every token still follows the style.",
    "",
    "## Rules for agents consuming this system",
    "- Use the shipped component classes; never hardcode colours, radii or spacing inline.",
    "- Colours come from CSS custom properties (tokens), never raw hex or oklch values.",
    "- Sizes and spacing come from the --spacing scale and the --radius-* steps above, not arbitrary pixel values.",
    `- Icons use the configured icon set (${system.icons}) at a consistent stroke width.`,
    "",
    `## Components (${COMPONENTS.length})`,
    COMPONENTS.join(", "),
    "",
    "## Registry",
    "GET /registry.json — full shadcn registry manifest (components + theme tokens).",
    "GET /llms.txt — this file.",
  ].join("\n");
}
