/** Runs the lint rules in lint-rules.ts against this system's real data,
 *  instead of just showing the static `passes` flag they ship with. Two
 *  sources are available here: every installed component's own classes
 *  (component-classes.ts, generated from the components' cva calls) and the
 *  system's token overrides (its light/dark custom-property maps). A rule
 *  that needs something neither source carries - whether a style landed in
 *  a `style` attribute on the repo's own preview components - reports
 *  `passes: null` rather than guessing. Pure functions over data: no DOM, no
 *  client store, so this file is safe to import from a server route or a
 *  Node check script. */

import { COMPONENT_CLASSES } from "./component-classes";
import { contrastRatio } from "./contrast";
import { systemVars, type SystemState } from "./system-defaults";

export type RuleOffender = { component: string; classes: string[] };

export type RuleResult = {
  id: string;
  /** null: this system has no way to check the rule from the data above. */
  passes: boolean | null;
  offenders: RuleOffender[];
  /** Measured detail (a ratio, a missing token) or why it can't be checked. */
  note?: string;
};

type Flat = { component: string; cls: string };

/** Every class any installed component carries, across its base and every
 *  variant/size value - the Utilities tab's own source. */
function flattenClasses(): Flat[] {
  const out: Flat[] = [];
  for (const [component, def] of Object.entries(COMPONENT_CLASSES)) {
    for (const cls of def.base) out.push({ component, cls });
    for (const group of Object.values(def.groups)) {
      for (const classes of Object.values(group)) {
        for (const cls of classes) out.push({ component, cls });
      }
    }
  }
  return out;
}

/** The real utility at the end of a class, with every `modifier:` prefix
 *  stripped. A modifier can carry brackets of its own (`has-[>svg]:...`), so
 *  colons only split when they sit outside every [] and (). */
function utilityOf(cls: string): string {
  let depth = 0;
  let utility = cls;
  let start = 0;
  for (let i = 0; i < cls.length; i += 1) {
    const char = cls[i];
    if (char === "[" || char === "(") depth += 1;
    else if (char === "]" || char === ")") depth -= 1;
    else if (char === ":" && depth === 0) {
      start = i + 1;
      utility = cls.slice(start);
    }
  }
  return utility;
}

/** Collapses hits into one offender per component, classes deduplicated and
 *  sorted so the same violation found on two variants shows once. */
function offendersFrom(hits: Flat[]): RuleOffender[] {
  const byComponent = new Map<string, Set<string>>();
  for (const { component, cls } of hits) {
    if (!byComponent.has(component)) byComponent.set(component, new Set());
    byComponent.get(component)!.add(cls);
  }
  return [...byComponent.entries()]
    .map(([component, classes]) => ({ component, classes: [...classes].sort() }))
    .sort((a, b) => a.component.localeCompare(b.component));
}

// ---- colors/raw, colors/red-text: a palette class or a hex literal where a
// token was expected. ----

const COLOR_UTILITY_PREFIXES = [
  "bg", "text", "border", "ring", "ring-offset", "fill", "stroke", "from",
  "via", "to", "outline", "decoration", "caret", "accent", "divide",
  "placeholder", "shadow", "underline",
];
const PALETTE_FAMILIES = [
  "red", "orange", "amber", "yellow", "lime", "green", "emerald", "teal",
  "cyan", "sky", "blue", "indigo", "violet", "purple", "fuchsia", "pink",
  "rose", "slate", "gray", "grey", "zinc", "neutral", "stone",
];
const HEX_RE = /#[0-9a-fA-F]{3,8}\b/;
const paletteRe = (families: string[]) =>
  new RegExp(
    `^-?(${COLOR_UTILITY_PREFIXES.join("|")})-(${families.join("|")})(-\\d{1,3})?(/\\d{1,3})?$`,
  );
const RAW_COLOR_RE = paletteRe(PALETTE_FAMILIES);
const RED_TEXT_RE = paletteRe(["red", "rose"]);

function componentColorHits(matcher: RegExp): Flat[] {
  return flattenClasses().filter(({ cls }) => {
    const utility = utilityOf(cls);
    return HEX_RE.test(utility) || matcher.test(utility);
  });
}

/** The system's own token overrides, checked the same way: a value should be
 *  the canonical oklch() the colour picker writes, not a raw hex or a
 *  palette name typed into an imported/edited workspace file. */
function tokenOverrideHits(system: SystemState, matcher: RegExp): Flat[] {
  const out: Flat[] = [];
  for (const theme of ["light", "dark"] as const) {
    for (const [token, value] of Object.entries(system[theme])) {
      if (HEX_RE.test(value) || matcher.test(value.trim())) {
        out.push({ component: `--${token} (${theme})`, cls: value });
      }
    }
  }
  return out;
}

// ---- sizes/made-up, spacing/scale: an arbitrary bracket value on a sizing
// utility, rather than a step from the scale. ----

const SIZE_PREFIXES = [
  "text", "leading", "tracking", "indent", "rounded", "rounded-t", "rounded-r",
  "rounded-b", "rounded-l", "rounded-tl", "rounded-tr", "rounded-bl", "rounded-br",
  "ring", "ring-offset", "outline", "outline-offset", "w", "h", "min-w", "min-h",
  "max-w", "max-h", "size", "inset", "inset-x", "inset-y", "top", "right",
  "bottom", "left", "translate-x", "translate-y", "translate-z", "border", "z",
  "shadow", "basis",
];
const SPACING_PREFIXES = [
  "p", "px", "py", "pt", "pr", "pb", "pl", "m", "mx", "my", "mt", "mr", "mb",
  "ml", "gap", "gap-x", "gap-y", "space-x", "space-y",
];
const COLOR_FN_RE = /^(rgb|rgba|hsl|hsla|oklch|lab|lch|color-mix)\(/;

/** True for e.g. `p-[3px]` on the "p" stem, false for a selector's own
 *  bracket (`has-[>svg]`) or a bracket holding only token references. */
function isArbitrarySize(utility: string, prefixes: string[]): boolean {
  const match = /^-?(.+)-\[(.+)\]$/.exec(utility);
  if (!match) return false;
  const [, stem, value] = match;
  if (!prefixes.includes(stem)) return false;
  if (value.startsWith("#") || COLOR_FN_RE.test(value)) return false;
  return /\d/.test(value);
}

function arbitrarySizeHits(prefixes: string[]): Flat[] {
  return flattenClasses().filter(({ cls }) => isArbitrarySize(utilityOf(cls), prefixes));
}

// ---- classes/dynamic, classes/written-out: a class that was never fully
// resolved to a literal Tailwind name. ----

const DYNAMIC_ARTIFACT_RE = /\$\{|`|\bundefined\b|\bNaN\b/;

function dynamicClassHits(): Flat[] {
  return flattenClasses().filter(({ cls }) => DYNAMIC_ARTIFACT_RE.test(cls));
}

function notWrittenOutHits(): Flat[] {
  return flattenClasses().filter(({ cls }) => cls.trim() === "" || /\s/.test(cls));
}

// ---- theme/dark-parity: every overridden token needs a counterpart in the
// other theme. ----

function darkParityOffenders(system: SystemState): RuleOffender[] {
  const lightKeys = new Set(Object.keys(system.light));
  const darkKeys = new Set(Object.keys(system.dark));
  const offenders: RuleOffender[] = [];
  for (const token of lightKeys) {
    if (!darkKeys.has(token)) {
      offenders.push({ component: `--${token}`, classes: ["set in light, missing in dark"] });
    }
  }
  for (const token of darkKeys) {
    if (!lightKeys.has(token)) {
      offenders.push({ component: `--${token}`, classes: ["set in dark, missing in light"] });
    }
  }
  return offenders.sort((a, b) => a.component.localeCompare(b.component));
}

// ---- radius/consistency: buttons, inputs and selects should all reach for
// --radius-md, i.e. carry a plain `rounded-md`. ----

const RADIUS_TARGETS = ["button", "input", "select"];
const RADIUS_STEP_RE = /^rounded-(none|xs|sm|md|lg|xl|2xl|3xl|4xl|full)$/;

function checkRadiusConsistency(): RuleResult {
  const offenders: RuleOffender[] = [];
  const missing: string[] = [];
  for (const name of RADIUS_TARGETS) {
    const def = COMPONENT_CLASSES[name];
    if (!def) {
      missing.push(name);
      continue;
    }
    const offStep = def.base.filter((cls) => RADIUS_STEP_RE.test(cls) && cls !== "rounded-md");
    if (offStep.length > 0) offenders.push({ component: name, classes: offStep });
  }
  const notes: string[] = [];
  if (missing.length > 0) {
    notes.push(
      `${missing.join(", ")} ${missing.length === 1 ? "carries" : "carry"} no cva classes to read here, so ${
        missing.length === 1 ? "it" : "they"
      } could not be checked.`,
    );
  }
  return {
    id: "radius/consistency",
    passes: offenders.length === 0,
    offenders,
    note: notes.join(" ") || undefined,
  };
}

// ---- contrast/body, contrast/primary: WCAG AA (4.5:1) for the pair, in both
// themes. ----

const CONTRAST_AA = 4.5;

function checkContrastPair(
  id: string,
  system: SystemState,
  fgToken: string,
  bgToken: string,
): RuleResult {
  const offenders: RuleOffender[] = [];
  const readings: string[] = [];
  for (const theme of ["light", "dark"] as const) {
    const vars = systemVars(system, theme);
    const fg = vars[`--${fgToken}`];
    const bg = vars[`--${bgToken}`];
    const ratio = fg && bg ? contrastRatio(fg, bg) : null;
    readings.push(`${theme} ${ratio === null ? "unreadable" : `${ratio.toFixed(2)}:1`}`);
    if (ratio === null || ratio < CONTRAST_AA) {
      offenders.push({
        component: theme,
        classes: [`${fgToken} on ${bgToken}: ${ratio === null ? "could not be read" : `${ratio.toFixed(2)}:1`}`],
      });
    }
  }
  return {
    id,
    passes: offenders.length === 0,
    offenders,
    note: `Measured ${readings.join(", ")} against the ${CONTRAST_AA}:1 WCAG AA floor.`,
  };
}

/** Runs every rule in lint-rules.ts against this system's real data. */
export function runLintChecks(system: SystemState): Record<string, RuleResult> {
  const colorHits = [...componentColorHits(RAW_COLOR_RE), ...tokenOverrideHits(system, RAW_COLOR_RE)];
  const redTextHits = [...componentColorHits(RED_TEXT_RE), ...tokenOverrideHits(system, RED_TEXT_RE)];
  const madeUpSizeHits = arbitrarySizeHits(SIZE_PREFIXES);
  const spacingHits = arbitrarySizeHits(SPACING_PREFIXES);
  const dynamicHits = dynamicClassHits();
  const writtenOutHits = notWrittenOutHits();
  const darkParity = darkParityOffenders(system);

  const results: Record<string, RuleResult> = {
    "colors/raw": { id: "colors/raw", passes: colorHits.length === 0, offenders: offendersFrom(colorHits) },
    "sizes/made-up": {
      id: "sizes/made-up",
      passes: madeUpSizeHits.length === 0,
      offenders: offendersFrom(madeUpSizeHits),
    },
    "classes/dynamic": {
      id: "classes/dynamic",
      passes: dynamicHits.length === 0,
      offenders: offendersFrom(dynamicHits),
    },
    "classes/written-out": {
      id: "classes/written-out",
      passes: writtenOutHits.length === 0,
      offenders: offendersFrom(writtenOutHits),
    },
    "styles/inline": {
      id: "styles/inline",
      passes: null,
      offenders: [],
      note:
        "Whether a preview component writes a style attribute can only be read from its source, " +
        "not from the component classes or token overrides available here - reported as unknown rather than passing.",
    },
    "colors/red-text": {
      id: "colors/red-text",
      passes: redTextHits.length === 0,
      offenders: offendersFrom(redTextHits),
    },
    "contrast/body": checkContrastPair("contrast/body", system, "foreground", "background"),
    "contrast/primary": checkContrastPair("contrast/primary", system, "primary-foreground", "primary"),
    "theme/dark-parity": {
      id: "theme/dark-parity",
      passes: darkParity.length === 0,
      offenders: darkParity,
    },
    "radius/consistency": checkRadiusConsistency(),
    "spacing/scale": {
      id: "spacing/scale",
      passes: spacingHits.length === 0,
      offenders: offendersFrom(spacingHits),
    },
  };

  return results;
}
