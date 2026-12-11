"use client";

import { useCallback, useSyncExternalStore } from "react";
import { realmStore } from "./realm-store";

export type CanvasView = "Docs" | "Preview";
export type Viewport = "desktop" | "tablet" | "mobile";

export type CanvasState = {
  view: CanvasView;
  /** "The canvas's whole width in view." */
  fit: boolean;
  viewport: Viewport;
  zoom: number;
  /** Canvas background: a token name the chrome resolves. */
  canvas: "canvas" | "surface" | "sunken" | "checker";
};

export const VIEWPORT_WIDTH: Record<Viewport, number | null> = {
  desktop: null,
  tablet: 768,
  mobile: 390,
};

export const ZOOM_STEPS = [50, 75, 88, 100, 125, 150, 200] as const;

/** The named zoom presets the reference's menu and command palette offer, each
 *  written out in full because that label is what a reader looks for. ⌘ +/−
 *  still walks the whole ZOOM_STEPS scale. */
export const ZOOM_PRESETS = [
  { zoom: 50, label: "Zoom to 50%" },
  { zoom: 100, label: "Zoom to 100%" },
  { zoom: 200, label: "Zoom to 200%" },
] as const;

/** The width a page is designed against, used when fitting the canvas. */
export const PAGE_WIDTH = 1120;

const DEFAULTS: CanvasState = {
  view: "Docs",
  fit: false,
  viewport: "desktop",
  zoom: 100,
  canvas: "canvas",
};

/** Shared with the preview frame's realm, so the toolbar's Docs/Preview
 *  toggle reaches the surface rendering inside the frame. */
const store = realmStore<CanvasState>("canvas-view", DEFAULTS);

/** Canvas chrome state: which view, which viewport, zoom and background. */
export function useCanvasView() {
  const current = useSyncExternalStore(store.subscribe, store.get, () => DEFAULTS);

  const set = useCallback((patch: Partial<CanvasState>) => {
    store.set({ ...store.get(), ...patch });
  }, []);

  /** One step along the reference's own zoom scale. */
  const step = useCallback((direction: 1 | -1) => {
    const index = ZOOM_STEPS.indexOf(store.get().zoom as (typeof ZOOM_STEPS)[number]);
    const from = index === -1 ? ZOOM_STEPS.indexOf(100) : index;
    const next = Math.min(Math.max(from + direction, 0), ZOOM_STEPS.length - 1);
    set({ zoom: ZOOM_STEPS[next], fit: false });
  }, [set]);

  const zoomIn = useCallback(() => step(1), [step]);
  const zoomOut = useCallback(() => step(-1), [step]);
  const zoomTo = useCallback((zoom: number) => set({ zoom, fit: false }), [set]);
  const zoomToFit = useCallback(() => set({ fit: true }), [set]);

  return {
    ...current,
    set,
    zoomIn,
    zoomOut,
    zoomTo,
    zoomToFit,
    setView: useCallback((view: CanvasView) => set({ view }), [set]),
  };
}
