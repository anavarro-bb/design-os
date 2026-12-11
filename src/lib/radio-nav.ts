"use client";

import { useRef, type KeyboardEvent } from "react";

/** Keyboard behaviour for a radiogroup, which the reference's segmented
 *  controls have and plain buttons do not: the arrow keys move between the
 *  options and select as they go, wrapping at both ends, and only the checked
 *  option is in the tab order so Tab steps over the group rather than through
 *  it. The reference builds these out of real radios (its Demo/Matrix toggle
 *  and its Style/Agent/Utilities/Lint tabs are both `radiogroup`s); here the
 *  options are buttons, so the roles and the keys are wired by hand.
 *
 *  Returns the props for one option, by index. With nothing selected the first
 *  option is the one Tab reaches, as a radio group with no checked option
 *  does. "Nothing selected" means no option matches, not only `value === ""`:
 *  Distribution reads the layer's justify-* class, and Button's own
 *  justify-center is not one of its three options, so a group that only
 *  checked for "" left the whole control out of the tab order. */
export function useRadioNav<T extends string>(
  values: readonly T[],
  value: T | "",
  onChange: (next: T) => void,
) {
  const items = useRef(new Map<number, HTMLElement | null>());

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (step === undefined) return;
    event.preventDefault();
    const next = (index + step + values.length) % values.length;
    onChange(values[next]);
    items.current.get(next)?.focus();
  };

  return (index: number) => {
    const own = values[index];
    const checked = value === own;
    const none = !values.includes(value as T);
    return {
      role: "radio" as const,
      "aria-checked": checked,
      // With nothing checked the group still needs exactly one tab stop.
      tabIndex: checked || (none && index === 0) ? 0 : -1,
      ref: (element: HTMLElement | null) => {
        items.current.set(index, element);
      },
      onKeyDown: (event: KeyboardEvent) => onKeyDown(event, index),
      onClick: () => onChange(own),
    };
  };
}
