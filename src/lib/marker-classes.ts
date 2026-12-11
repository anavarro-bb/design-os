/** Marker overrides, applied to what the preview actually rendered.
 *
 *  `system.markers` is the Utilities tab's per-marker class list: an override
 *  for cn-button-variant-secondary replaces the classes that variant carries.
 *  It was stored and never read, so the editor moved and the frame did not.
 *
 *  There is no CSS rule to hang it on: this clone's components are the
 *  canonical shadcn registry, which carries no `cn-*` marker class, and their
 *  classes come out of each cva at render time. So an override reaches the
 *  preview the way the inspector's own edits already do (setClasses in
 *  layer-selection.ts): by rewriting the rendered element's class list. */

import { classesFor } from "./component-classes";
import { COMPONENT_RULES, type ComponentMarker } from "./component-rules-manifest";

/** The data-slot a slot marker marks. cn-accordion-trigger marks
 *  data-slot="accordion-trigger", whose marker.value is only "trigger", so the
 *  marker name — not the value — is what names the slot. */
export const slotOf = (marker: ComponentMarker) => marker.marker.replace(/^cn-/, "");

/** Which component declares a marker, and every data-slot that component
 *  renders — the only elements one of its markers may touch. */
export type MarkerTarget = { slug: string; marker: ComponentMarker; slots: string[] };

const targets = new Map<string, MarkerTarget>();
for (const rules of COMPONENT_RULES) {
  const slots = rules.markers.filter((marker) => marker.kind === "slot").map(slotOf);
  for (const marker of rules.markers) {
    targets.set(marker.marker, { slug: rules.name, marker, slots });
  }
}

export const markerTarget = (marker: string): MarkerTarget | undefined => targets.get(marker);

/** The classes a marker carries before any override, resolved exactly as the
 *  Utilities tab resolves them: the component's own cva first (the manifest
 *  has no variant or size classes at all), then the manifest. */
export function markerDefaults(slug: string, marker: ComponentMarker): string[] {
  const cva = classesFor(slug);
  if (cva) {
    if (marker.kind === "slot" && marker.value === slug) return cva.base;
    const axis =
      marker.kind === "variant"
        ? cva.groups.variant
        : marker.kind === "size"
          ? cva.groups.size
          : undefined;
    const values = axis?.[marker.value];
    if (values) return values;
  }
  return marker.classes;
}

/** One element's class list with a marker's own classes swapped for the
 *  override: the marker owns `defaults`, so those go and the override takes
 *  their place; everything else the element carries is left alone. */
export function overrideClasses(
  classes: string[],
  defaults: string[],
  override: string[],
): string[] {
  const kept = classes.filter((name) => !defaults.includes(name));
  return [...kept, ...override.filter((name) => !kept.includes(name))];
}

/** Whether this element is one the marker may rewrite. A slot marker is
 *  identified by its data-slot alone; a variant or size has no attribute of
 *  its own in the DOM, so it is identified by the classes its cva adds. */
function isMarked(element: HTMLElement, target: MarkerTarget, defaults: string[]): boolean {
  if (target.marker.kind === "slot") return true;
  const classes = element.className.split(/\s+/);
  return defaults.every((name) => classes.includes(name));
}

/** Pristine class lists, so removing an override restores what the component
 *  rendered rather than leaving the last override behind. */
const pristine = new WeakMap<HTMLElement, string>();
let touched: HTMLElement[] = [];

/**
 * Re-applies every marker override onto the preview inside `root`. Idempotent:
 * each run first puts back what it changed last time, so a removed override
 * reverts and a changed one does not stack. Returns how many elements changed.
 *
 * shortcut: only the markers a component's cva declares can be found — a
 * variant with no classes of its own has nothing to match on in the DOM.
 * Upgrade if the components ever ship their own `cn-*` marker classes, which
 * would make this a CSS rule instead of a DOM rewrite.
 */
export function applyMarkerOverrides(
  root: Document | HTMLElement,
  markers: Record<string, string[]>,
): number {
  for (const element of touched) {
    const before = pristine.get(element);
    if (before !== undefined) element.className = before;
  }
  touched = [];

  let changed = 0;
  for (const [name, override] of Object.entries(markers)) {
    const target = markerTarget(name);
    if (!target) continue;
    const defaults = markerDefaults(target.slug, target.marker);
    if (target.marker.kind !== "slot" && defaults.length === 0) continue;
    const selector =
      target.marker.kind === "slot"
        ? `.preview [data-slot="${slotOf(target.marker)}"]`
        : target.slots.map((slot) => `.preview [data-slot="${slot}"]`).join(",");
    if (!selector) continue;
    for (const element of root.querySelectorAll<HTMLElement>(selector)) {
      if (!isMarked(element, target, defaults)) continue;
      if (!pristine.has(element)) pristine.set(element, element.className);
      touched.push(element);
      const classes = element.className.split(/\s+/).filter(Boolean);
      element.className = overrideClasses(classes, defaults, override).join(" ");
      changed += 1;
    }
  }
  return changed;
}
