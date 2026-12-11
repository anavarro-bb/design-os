"use client";

import { useCallback, useSyncExternalStore } from "react";

/** Where a prop takes effect: the single demo, or every cell of the variant matrix. */
export type PropScope = "In the demo" | "In the matrix";

export type PropSpec =
  | { name: string; label: string; detail: string; scope: PropScope; kind: "switch"; value: boolean }
  | {
      name: string;
      label: string;
      detail: string;
      scope: PropScope;
      kind: "enum";
      value: string;
      options: string[];
    };

/** The props the reference exposes on each component's demo, with its own copy.
 *  "Every control, off the happy path." */
export const DEMO_PROPS: Record<string, PropSpec[]> = {
  dialog: [
    {
      name: "showCloseButton",
      label: "Close button",
      detail: "Shows the X in the top right corner of the dialog.",
      scope: "In the demo",
      kind: "switch",
      value: true,
    },
  ],
  sheet: [
    {
      name: "showCloseButton",
      label: "Close button",
      detail: "Shows the X in the top right corner of the sheet.",
      scope: "In the demo",
      kind: "switch",
      value: true,
    },
    {
      name: "side",
      label: "Side",
      detail: "Which side of the trigger the sheet opens on.",
      scope: "In the demo",
      kind: "enum",
      value: "right",
      options: ["top", "right", "bottom", "left"],
    },
  ],
  "dropdown-menu": [
    {
      name: "modal",
      label: "Modal",
      detail:
        "On: the page behind the open menu cannot be scrolled or clicked. Off: the page stays usable.",
      scope: "In the demo",
      kind: "switch",
      value: true,
    },
    {
      name: "side",
      label: "Side",
      detail: "Which side of the trigger the menu opens on.",
      scope: "In the demo",
      kind: "enum",
      value: "bottom",
      options: ["top", "right", "bottom", "left"],
    },
    {
      name: "align",
      label: "Alignment",
      detail: "How the menu lines up with the trigger on that side.",
      scope: "In the demo",
      kind: "enum",
      value: "start",
      options: ["start", "center", "end"],
    },
  ],
  popover: [
    {
      name: "side",
      label: "Side",
      detail: "Which side of the trigger the popover opens on.",
      scope: "In the demo",
      kind: "enum",
      value: "bottom",
      options: ["top", "right", "bottom", "left"],
    },
    {
      name: "align",
      label: "Alignment",
      detail: "How the popover lines up with the trigger on that side.",
      scope: "In the demo",
      kind: "enum",
      value: "center",
      options: ["start", "center", "end"],
    },
  ],
  tooltip: [
    {
      name: "side",
      label: "Side",
      detail: "Which side of the trigger the tooltip shows on.",
      scope: "In the demo",
      kind: "enum",
      value: "top",
      options: ["top", "right", "bottom", "left"],
    },
  ],
  select: [
    {
      name: "clearable",
      label: "Clearable",
      detail: "Shows a button in the field that empties it.",
      scope: "In the matrix",
      kind: "switch",
      value: false,
    },
    {
      name: "overTrigger",
      label: "Over trigger",
      detail: "The list opens over the field instead of below it.",
      scope: "In the demo",
      kind: "switch",
      value: false,
    },
    {
      name: "align",
      label: "Alignment",
      detail: "Where the list opens. Used only while Over trigger is off.",
      scope: "In the demo",
      kind: "enum",
      value: "start",
      options: ["start", "center", "end"],
    },
  ],
  combobox: [
    {
      name: "highlightFirst",
      label: "Highlight first",
      detail: "Highlights the first match while typing, so Enter picks it.",
      scope: "In the demo",
      kind: "switch",
      value: true,
    },
    {
      name: "clearable",
      label: "Clearable field",
      detail: "Shows a button in the field that empties it.",
      scope: "In the matrix",
      kind: "switch",
      value: true,
    },
  ],
  input: [
    {
      name: "disabled",
      label: "Disabled field",
      detail: "Every control, off the happy path.",
      scope: "In the matrix",
      kind: "switch",
      value: false,
    },
    {
      name: "readOnly",
      label: "Read only number",
      detail: "The value can be read and copied, not typed over.",
      scope: "In the matrix",
      kind: "switch",
      value: false,
    },
  ],
  field: [
    {
      name: "labelPosition",
      label: "Label position",
      detail: "Label above, for wide controls",
      scope: "In the matrix",
      kind: "enum",
      value: "above",
      options: ["above", "inline"],
    },
  ],
  checkbox: [
    {
      name: "checked",
      label: "Checked",
      detail: "Off: not checked",
      scope: "In the matrix",
      kind: "switch",
      value: false,
    },
  ],
  switch: [
    {
      name: "checked",
      label: "Checked",
      detail: "Off: not checked",
      scope: "In the matrix",
      kind: "switch",
      value: false,
    },
  ],
  button: [
    {
      name: "size",
      label: "Size",
      detail: "Use the size prop instead.",
      scope: "In the matrix",
      kind: "enum",
      value: "default",
      options: ["sm", "default", "lg", "icon"],
    },
    {
      name: "variant",
      label: "Variant",
      detail: "Use the variant prop instead.",
      scope: "In the matrix",
      kind: "enum",
      value: "default",
      options: ["default", "secondary", "outline", "ghost", "link", "destructive"],
    },
  ],
};

type Values = Record<string, Record<string, boolean | string>>;

const listeners = new Set<() => void>();
let values: Values = {};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** The demo's live prop values. Session state: a reload shows the component's
 *  own defaults again, as the reference's demos do. */
export function useDemoProps(slug: string) {
  const all = useSyncExternalStore(
    subscribe,
    () => values,
    () => values,
  );

  const specs = DEMO_PROPS[slug] ?? [];
  const current = all[slug] ?? {};

  const valueOf = (spec: PropSpec) => current[spec.name] ?? spec.value;

  const set = useCallback(
    (name: string, value: boolean | string) => {
      values = { ...values, [slug]: { ...(values[slug] ?? {}), [name]: value } };
      listeners.forEach((listener) => listener());
    },
    [slug],
  );

  /** "Give at least one prop to set or reset." */
  const reset = useCallback(() => {
    if (!values[slug]) return;
    const next = { ...values };
    delete next[slug];
    values = next;
    listeners.forEach((listener) => listener());
  }, [slug]);

  return { specs, valueOf, set, reset, edited: Object.keys(current).length };
}

/** For a demo that reads one of its own props, live as the panel changes it. */
export function useDemoProp<T extends boolean | string>(slug: string, name: string, fallback: T): T {
  const all = useSyncExternalStore(
    subscribe,
    () => values,
    () => values,
  );
  return (all[slug]?.[name] as T) ?? fallback;
}
