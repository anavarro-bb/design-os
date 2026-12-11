/** Which glyph an svg in the preview is drawing.
 *
 *  `system.icons` chooses the set every component reaches for, but the
 *  components import lucide directly, so the only trace of which glyph an svg
 *  holds is the class lucide puts on it: <ArrowRightIcon /> renders
 *  class="lucide lucide-arrow-right". That class is the key the generated swap
 *  table is read with, so the chosen set's glyph can take its place.
 *
 *  The table is keyed by the class lucide really emits — read from a render in
 *  scripts/extract-icon-sets.mjs, not kebab-cased from the export name, which
 *  misses every glyph lucide has renamed (Trash2Icon renders lucide-trash). */

import { ICON_SWAPS, type IconSwap } from "./icon-sets-manifest";

const byClass = new Map<string, IconSwap>(ICON_SWAPS.map((swap) => [swap.token, swap]));

/** The concept an svg's lucide-* class names, or undefined for a glyph the
 *  swap table does not map across sets. */
export const conceptOf = (lucideClassName: string): IconSwap | undefined =>
  byClass.get(lucideClassName);

/** Every glyph the chosen set can stand in for: the lucide class to look for
 *  in the preview, and the name to draw it with. Empty for lucide itself,
 *  which is already what the components render. */
export function swapsFor(set: string): { token: string; name: string }[] {
  if (set === "lucide") return [];
  const swaps: { token: string; name: string }[] = [];
  for (const [token, concept] of byClass) {
    const name = concept.names[set];
    if (name) swaps.push({ token, name });
  }
  return swaps;
}
