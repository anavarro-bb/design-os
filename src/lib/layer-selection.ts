"use client";

import { useCallback, useSyncExternalStore } from "react";
import { titleize } from "./nav";
import { previewDocument } from "./preview-frame";
import { realmStore } from "./realm-store";
import { setMarkerClasses } from "./system-store";

export type SelectedLayer = {
  id: string;
  name: string;
  slot: string;
  tag: string;
  classes: string[];
  /** The style rule this layer is an instance of, when it has one (a component
   *  page's root, a matrix cell). Editing it then goes through the system
   *  store, so the change is persisted and Undo covers it. An element picked
   *  off the canvas with no rule behind it has none, and its edit stays on the
   *  element it was made on. */
  marker?: string;
};

/** Shared with the preview frame's realm: the canvas selects there, the
 *  inspector and the layers panel read it here. */
const store = realmStore<SelectedLayer | null>("layer-selection", null);
const hover = realmStore<SelectedLayer | null>("layer-hover", null);

/** The layer the inspector is editing, published by the layers panel. */
export function useLayerSelection() {
  const current = useSyncExternalStore(store.subscribe, store.get, () => null);

  const select = useCallback((layer: SelectedLayer | null) => store.set(layer), []);

  /** Classes are applied to the live element, which is what the canvas shows,
   *  and recorded against the layer's rule when it has one so the edit
   *  survives a reload and Undo can take it back. */
  const setClasses = useCallback((classes: string[]) => {
    const selected = store.get();
    if (!selected) return;
    store.set({ ...selected, classes });
    if (selected.marker) {
      // One writer only. Writing the element here as well poisoned the
      // pristine class list marker-classes.ts remembers, so an Undo that
      // correctly removed the override had nothing to restore and the element
      // kept the edit on screen — the store said one thing and the canvas
      // another. The override is the single source; marker-classes applies it
      // and puts the original list back when it goes.
      setMarkerClasses(selected.marker, classes);
      return;
    }
    // No rule behind this layer: the edit lives on the element it was made on.
    const element = previewDocument().querySelector<HTMLElement>(
      `[data-layer-id="${selected.id}"]`,
    );
    if (element) element.className = classes.join(" ");
  }, []);

  return { selected: current, select, setClasses };
}

/** Names a rendered element after its slot and keeps its id on the element,
 *  which is how the overlay and the inspector find it again. */
function describe(target: HTMLElement): SelectedLayer {
  if (!target.dataset.layerId) {
    target.dataset.layerId = `canvas-${Math.random().toString(36).slice(2, 9)}`;
  }
  return {
    id: target.dataset.layerId,
    // "Badge", the way the reference's badge and the layers panel print it.
    name: target.dataset.slot ? titleize(target.dataset.slot) : target.tagName.toLowerCase(),
    slot: target.dataset.slot ?? "",
    tag: target.tagName.toLowerCase(),
    classes: target.className.split(/\s+/).filter(Boolean),
  };
}

/** Selecting a rendered element, from the canvas or from inside the preview
 *  frame. */
export function selectLayerFromElement(target: HTMLElement) {
  store.set(describe(target));
}

/** The element under the pointer, which the reference annotates the same way
 *  it annotates the selected one. Null when the pointer is on nothing. */
export function hoverLayerFromElement(target: HTMLElement | null) {
  const next = target ? describe(target) : null;
  // pointerover repeats for every child crossed inside the same layer.
  if (next?.id === hover.get()?.id) return;
  hover.set(next);
}

/** The hovered layer, for the overlay. */
export function useHoveredLayer() {
  return useSyncExternalStore(hover.subscribe, hover.get, () => null);
}

/** Clears the selection from either realm. */
export function clearLayerSelection() {
  store.set(null);
}
