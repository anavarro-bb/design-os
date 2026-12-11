/** The Utilities tab's grouping: a component's own markers (its base slot,
 *  its variants, its sizes), each broken into the reference's six state
 *  subsections by the state prefix each class carries. Pure and unit-tested
 *  by scripts/check-component-utilities.mjs. */

import type { ComponentMarker, ComponentRules } from "./component-rules-manifest";

export type StateGroupKind = "default" | "focus" | "pressed" | "disabled" | "invalid" | "icons";

export const STATE_GROUP_ORDER: StateGroupKind[] = [
  "default",
  "focus",
  "pressed",
  "disabled",
  "invalid",
  "icons",
];

export const STATE_GROUP_LABEL: Record<StateGroupKind, string> = {
  default: "Default",
  focus: "Focus",
  pressed: "Pressed",
  disabled: "Disabled",
  invalid: "Invalid",
  icons: "Icons",
};

/** The trigger shown in muted mono beside each subsection heading. */
export const STATE_GROUP_TRIGGER: Record<StateGroupKind, string> = {
  default: "",
  focus: "focus-visible",
  pressed: "active",
  disabled: "disabled",
  invalid: "aria-invalid",
  icons: "svg · icon slots",
};

const ICON_SCOPE = /^\[&_svg(:not\(\[class\*='size-'\]\))?\]:/;

/** Classify one Tailwind utility class by the state prefix it carries,
 *  seeing through a leading "dark:" so a dark-mode override still lands in
 *  its real state group (e.g. "dark:aria-invalid:ring-destructive/40" is
 *  Invalid, not Default). */
export function classifyUtility(className: string): StateGroupKind {
  const bare = className.replace(/^dark:/, "");
  if (ICON_SCOPE.test(bare)) return "icons";
  if (bare.startsWith("focus-visible:")) return "focus";
  if (bare.startsWith("active:")) return "pressed";
  if (bare.startsWith("disabled:")) return "disabled";
  if (bare.startsWith("aria-invalid:")) return "invalid";
  return "default";
}

const GROUP_PREFIX: Record<StateGroupKind, RegExp | null> = {
  default: null,
  focus: /^focus-visible:/,
  pressed: /^active:/,
  disabled: /^disabled:/,
  invalid: /^aria-invalid:/,
  icons: ICON_SCOPE,
};

/** How one chip reads: its display text with the subsection's own prefix
 *  stripped (it is already named by the heading), plus the trailing muted
 *  qualifier the reference shows on a dark-mode override or a complex
 *  svg `:not()` selector. */
export function displayUtility(
  className: string,
  kind: StateGroupKind,
): { text: string; qualifier: string } {
  const hasDark = className.startsWith("dark:");
  const rest = hasDark ? className.slice("dark:".length) : className;
  const prefix = GROUP_PREFIX[kind];
  const isComplexIconSelector = kind === "icons" && /^\[&_svg:not\(/.test(rest);
  const text = prefix ? rest.replace(prefix, "") : rest;
  const qualifier = hasDark ? "dark" : isComplexIconSelector ? "svg" : "";
  return { text, qualifier };
}

/** A semantic color token worth a swatch dot — structural utilities
 *  (border widths, ring widths) never match. */
const SWATCH_UTILITY =
  /^(?:dark:)?(?:bg|border|ring|text)-(primary|secondary|destructive|accent|muted|foreground|background|input)(?:-foreground)?(?:\/\d+)?$/;

/** A CSS color for the chip's leading dot, or null when this utility isn't
 *  a semantic color (most aren't). Reads the system's own token variable
 *  rather than a hardcoded color. */
export function swatchFor(className: string): string | null {
  const match = SWATCH_UTILITY.exec(className);
  if (!match) return null;
  return `var(--${match[1]})`;
}

/** One subsection: a state group's utilities, in manifest order. Empty
 *  groups are dropped by groupUtilities. */
export type UtilityGroup = {
  kind: StateGroupKind;
  label: string;
  trigger: string;
  classes: string[];
};

/** Splits a flat class list into the reference's six state subsections. */
export function groupUtilities(classes: string[]): UtilityGroup[] {
  const byKind = new Map<StateGroupKind, string[]>();
  for (const className of classes) {
    const kind = classifyUtility(className);
    const bucket = byKind.get(kind);
    if (bucket) bucket.push(className);
    else byKind.set(kind, [className]);
  }
  return STATE_GROUP_ORDER.filter((kind) => (byKind.get(kind)?.length ?? 0) > 0).map((kind) => ({
    kind,
    label: STATE_GROUP_LABEL[kind],
    trigger: STATE_GROUP_TRIGGER[kind],
    classes: byKind.get(kind) ?? [],
  }));
}

/** One collapsible section of the Utilities tab: a manifest marker, its
 *  section title ("Button", "Variant: default", "Size: icon"), its live
 *  classes, and those classes grouped by state. */
export type MarkerSection = {
  marker: ComponentMarker;
  title: string;
  classes: string[];
  groups: UtilityGroup[];
};

const titleFor = (componentTitle: string, marker: ComponentMarker): string => {
  if (marker.kind === "slot") return componentTitle;
  if (marker.kind === "variant") return `Variant: ${marker.value}`;
  return `Size: ${marker.value}`;
};

/** Builds every section the Utilities tab shows for a component: one for
 *  its base slot, one per variant, one per size, in the manifest's order.
 *  `classesFor` resolves a marker's live classes — a system override, the
 *  manifest default, or (for the slot currently on the canvas) the selected
 *  layer's own classes. */
export function componentUtilitySections(
  rules: ComponentRules,
  componentTitle: string,
  classesFor: (marker: ComponentMarker) => string[],
): MarkerSection[] {
  return rules.markers.map((marker) => {
    const classes = classesFor(marker);
    return {
      marker,
      title: titleFor(componentTitle, marker),
      classes,
      groups: groupUtilities(classes),
    };
  });
}

/** Total utility count across every section — the filter's "All (N)". */
export const totalUtilityCount = (sections: MarkerSection[]): number =>
  sections.reduce((sum, section) => sum + section.classes.length, 0);
