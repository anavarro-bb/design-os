/** Compares this system against the app's snapshot (DEFAULT_SYSTEM), instead
 *  of just labelling an edited component "Update available". Three sources
 *  are diffed: the system's per-marker utility overrides against what each
 *  marker ships in component-rules-manifest.ts (the reference's own
 *  extracted class rules - the one source that covers every marker, not
 *  only components with a cva), the system's light/dark token overrides
 *  against DEFAULT_SYSTEM's (empty) maps, and the system's foundation values
 *  (style, radius, spacing, typography, shadow, icons) against
 *  DEFAULT_SYSTEM's. Pure functions over data: no DOM, no client store, so
 *  this file is safe to import from a server route or a Node check script. */

import { COMPONENT_RULES } from "./component-rules-manifest";
import { DEFAULT_SYSTEM, type SystemState } from "./system-defaults";

export type MarkerDiff = {
  marker: string;
  kind: string;
  value: string;
  /** Utilities the override adds that the marker doesn't ship. */
  added: string[];
  /** Utilities the marker ships that the override drops. */
  removed: string[];
  /** Utilities both the override and the marker carry. */
  kept: string[];
};

export type ComponentDiff = {
  name: string;
  markers: MarkerDiff[];
};

export type TokenDiff = {
  theme: "light" | "dark";
  token: string;
  value: string;
};

export type FoundationDiff = {
  key: string;
  label: string;
  oldValue: string;
  newValue: string;
};

export type UpdateReport = {
  components: ComponentDiff[];
  tokens: TokenDiff[];
  foundations: FoundationDiff[];
  markerCount: number;
  tokenCount: number;
  foundationCount: number;
  upToDate: boolean;
};

type MarkerInfo = { component: string; kind: string; value: string; classes: string[] };

/** Every marker any installed component ships, keyed by its marker string -
 *  the Registry's own source, built once since COMPONENT_RULES never
 *  changes at runtime. */
function buildMarkerIndex(): Map<string, MarkerInfo> {
  const index = new Map<string, MarkerInfo>();
  for (const component of COMPONENT_RULES) {
    for (const marker of component.markers) {
      index.set(marker.marker, {
        component: component.name,
        kind: marker.kind,
        value: marker.value,
        classes: marker.classes,
      });
    }
  }
  return index;
}

const MARKER_INDEX = buildMarkerIndex();

/** Which markers this system overrides, grouped by component, each diffed
 *  against what that marker ships. A marker the manifest doesn't recognise
 *  (shortcut: can only happen if the app shipped a newer component set than
 *  this manifest was generated from) is reported as fully added rather than
 *  silently dropped. */
export function componentDiffs(system: SystemState): ComponentDiff[] {
  const byComponent = new Map<string, MarkerDiff[]>();
  for (const [marker, override] of Object.entries(system.markers)) {
    const info = MARKER_INDEX.get(marker);
    const component = info?.component ?? marker.replace(/^cn-/, "").split("-")[0];
    const shipped = info?.classes ?? [];
    const overrideSet = new Set(override);
    const shippedSet = new Set(shipped);
    const diff: MarkerDiff = {
      marker,
      kind: info?.kind ?? "slot",
      value: info?.value ?? marker,
      added: override.filter((cls) => !shippedSet.has(cls)).sort(),
      removed: shipped.filter((cls) => !overrideSet.has(cls)).sort(),
      kept: shipped.filter((cls) => overrideSet.has(cls)).sort(),
    };
    if (!byComponent.has(component)) byComponent.set(component, []);
    byComponent.get(component)!.push(diff);
  }
  return [...byComponent.entries()]
    .map(([name, markers]) => ({
      name,
      markers: markers.sort((a, b) => a.marker.localeCompare(b.marker)),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** Tokens this system overrides in each theme, against DEFAULT_SYSTEM's own
 *  (empty) maps - written generically so a future default token would still
 *  diff correctly instead of only ever listing every key. */
export function tokenDiffs(system: SystemState): TokenDiff[] {
  const out: TokenDiff[] = [];
  for (const theme of ["light", "dark"] as const) {
    const defaults = DEFAULT_SYSTEM[theme];
    for (const [token, value] of Object.entries(system[theme])) {
      if (defaults[token] !== value) out.push({ theme, token, value });
    }
  }
  return out.sort((a, b) =>
    a.theme === b.theme ? a.token.localeCompare(b.token) : a.theme.localeCompare(b.theme),
  );
}

const FOUNDATION_FIELDS = [
  ["style", "Style"],
  ["radius", "Radius"],
  ["spacing", "Spacing"],
  ["tracking", "Tracking"],
  ["fontWeight", "Weight"],
  ["lineHeight", "Line height"],
  ["shadowColor", "Shadow color"],
  ["shadowOpacity", "Shadow opacity"],
  ["shadowBlur", "Shadow blur"],
  ["shadowSpread", "Shadow spread"],
  ["shadowOffsetX", "Shadow offset x"],
  ["shadowOffsetY", "Shadow offset y"],
  ["icons", "Icon set"],
  ["iconSize", "Icon size"],
  ["iconStroke", "Icon stroke"],
  ["iconOpacity", "Icon opacity"],
  ["iconColor", "Icon color"],
  ["phosphorWeight", "Phosphor weight"],
] as const satisfies readonly (readonly [keyof SystemState, string])[];

/** The foundation values - style, radius, spacing, typography, shadow seed
 *  and icon settings - that differ from DEFAULT_SYSTEM, old value to new. */
export function foundationDiffs(system: SystemState): FoundationDiff[] {
  const out: FoundationDiff[] = [];
  for (const [key, label] of FOUNDATION_FIELDS) {
    const oldValue = DEFAULT_SYSTEM[key];
    const newValue = system[key];
    if (oldValue !== newValue) {
      out.push({ key, label, oldValue: String(oldValue), newValue: String(newValue) });
    }
  }
  return out;
}

/** Runs the full comparison against the app's snapshot. */
export function runUpdateCheck(system: SystemState): UpdateReport {
  const components = componentDiffs(system);
  const tokens = tokenDiffs(system);
  const foundations = foundationDiffs(system);
  const markerCount = components.reduce((sum, component) => sum + component.markers.length, 0);
  return {
    components,
    tokens,
    foundations,
    markerCount,
    tokenCount: tokens.length,
    foundationCount: foundations.length,
    upToDate: markerCount === 0 && tokens.length === 0 && foundations.length === 0,
  };
}
