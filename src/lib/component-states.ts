import { classesFor } from "./component-classes";
import { rulesFor } from "./component-rules-manifest";

/** The state attributes a component responds to, read out of the variant
 *  prefixes on its own slot classes (data-open:, aria-disabled:, and the rest).
 *  The reference says "Its docs list no state attributes." when there are none. */
export function statesFor(slug: string): string[] {
  const states = new Set<string>();

  // The component's own cva carries every state-prefixed class; the extracted
  // CSS rules do not, so they are only the fallback for a component that
  // declares no cva.
  const declared = classesFor(slug);
  const fromCva = declared
    ? [
        ...declared.base,
        ...Object.values(declared.groups).flatMap((values) => Object.values(values).flat()),
      ]
    : [];
  for (const name of fromCva) collect(name, states);

  const rules = rulesFor(slug);
  if (!rules) return [...states].sort();

  for (const marker of rules.markers) {
    for (const name of marker.classes) {
      collect(name, states);
    }
  }
  return [...states].sort();
}

/** A class's variant prefixes, keeping the state ones. */
function collect(name: string, states: Set<string>) {
  for (const part of name.split(":").slice(0, -1)) {
    const state = part.replace(/^group(-[\w-]+)?\//, "").replace(/^peer(-[\w-]+)?\//, "");
    if (/^(data-|aria-|focus-visible$|focus$|hover$|active$|disabled$)/.test(state)) {
      states.add(state);
    }
  }
}
