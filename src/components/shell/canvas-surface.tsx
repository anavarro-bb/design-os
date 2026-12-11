"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PAGE_WIDTH, VIEWPORT_WIDTH, useCanvasView } from "@/lib/canvas-view";
import { setSpaceHeld, spaceHeld, startPan } from "@/lib/canvas-pan";
import { SelectionOverlay } from "@/components/preview/selection-overlay";
import { previewDocument } from "@/lib/preview-frame";
import { selectLayerFromElement, useLayerSelection } from "@/lib/layer-selection";

/** A trackpad pinch is continuous, so the canvas zoom is too, between these. */
const MIN_ZOOM = 25;
const MAX_ZOOM = 400;

const BACKGROUNDS = {
  canvas: "bg-app-canvas",
  surface: "bg-app-surface",
  sunken: "bg-app-surface-sunken",
  checker: "",
} as const;

/** Also the alpha track's backdrop in the colour picker. */
export const CHECKER: React.CSSProperties = {
  backgroundColor: "var(--app-checker-a)",
  backgroundImage:
    "linear-gradient(45deg, var(--app-checker-b) 25%, transparent 25%, transparent 75%, var(--app-checker-b) 75%), linear-gradient(45deg, var(--app-checker-b) 25%, transparent 25%, transparent 75%, var(--app-checker-b) 75%)",
  backgroundSize:
    "calc(var(--app-checker-size) * 2) calc(var(--app-checker-size) * 2), calc(var(--app-checker-size) * 2) calc(var(--app-checker-size) * 2)",
  backgroundPosition: "0 0, var(--app-checker-size) var(--app-checker-size)",
};

/** The scrolling canvas: carries the background, the zoom and the viewport width. */
export function CanvasSurface({ children }: { children: ReactNode }) {
  const { zoom, fit, viewport, canvas, set, zoomIn, zoomOut, zoomTo, zoomToFit } = useCanvasView();
  const frame = useRef<HTMLDivElement>(null);
  const [fitted, setFitted] = useState(100);
  const [grabbing, setGrabbing] = useState(false);
  const { select } = useLayerSelection();

  // Fit keeps the canvas's whole width in view as the pane is resized.
  useEffect(() => {
    const element = frame.current;
    if (!element || !fit) return;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      if (width > 0) setFitted(Math.round((width / PAGE_WIDTH) * 100));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [fit]);

  // "Canvas zoom. Scroll, Space-drag or middle-drag pans." Space is tracked on
  // the window so the drag starts wherever the pointer already is, and in the
  // store the preview frame shares, so a drag that starts over the preview
  // reads the same state (see canvas-pan.ts).
  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      if (event.code === "Space") setSpaceHeld(true);
      if (!event.metaKey && !event.ctrlKey) return;
      if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        zoomIn();
      } else if (event.key === "-") {
        event.preventDefault();
        zoomOut();
      } else if (event.key === "0") {
        event.preventDefault();
        zoomTo(100);
      } else if (event.key === "1") {
        event.preventDefault();
        zoomToFit();
      }
    };
    const up = (event: KeyboardEvent) => {
      if (event.code === "Space") setSpaceHeld(false);
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [zoomIn, zoomOut, zoomTo, zoomToFit]);

  // The same gestures inside the preview frame are handled there, by
  // frame-bridge.tsx: its events never reach this element.
  //
  // "Open a component page or ⌘-click an element on the canvas."
  const onClick = (event: React.MouseEvent) => {
    if (!event.metaKey && !event.ctrlKey) return;
    const target = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-slot]");
    if (!target) return;
    event.preventDefault();
    selectLayerFromElement(target);
  };

  // "Tab to the element on the canvas to see this state." That is native
  // tabbing: the demos carry real buttons, inputs and selects, so the canvas
  // must not intercept Tab or it would take them out of the tab order and
  // swallow their own Enter and Space. Selecting the focused element is a
  // modifier away instead, and Escape clears the selection.
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      select(null);
      return;
    }
    if (event.key !== "Enter" || !(event.metaKey || event.ctrlKey)) return;
    const active = document.activeElement as HTMLElement | null;
    const target = active?.closest<HTMLElement>("[data-slot]");
    if (!target || !frame.current?.contains(target)) return;
    event.preventDefault();
    selectLayerFromElement(target);
  };

  const onPointerDown = (event: React.PointerEvent) => {
    const element = frame.current;
    if (!element) return;
    if (event.button !== 1 && !spaceHeld()) return;
    event.preventDefault();
    startPan(element, event, setGrabbing);
  };

  const scale = fit ? fitted : zoom;

  // A zoom change rewrites every length in the preview, which the components'
  // own `transition-all` would then animate — a pinch across the board starts
  // ~1,600 button transitions per step, and each running transition keeps
  // invalidating style and layout. Marking the preview's document switches
  // them off for the gesture and for 150ms after its last step; the rule lives
  // in globals.css, which both documents load.
  useEffect(() => {
    const root = previewDocument().documentElement;
    root.dataset.canvasZooming = "";
    const settled = window.setTimeout(() => {
      delete root.dataset.canvasZooming;
    }, 150);
    return () => {
      window.clearTimeout(settled);
      delete root.dataset.canvasZooming;
    };
  }, [scale]);

  // The native wheel listener is bound once, so it reads the live zoom from a
  // ref rather than from its own closure. Synced in an effect: writing a ref
  // during render is what this repo's lint forbids.
  const live = useRef({ zoom, fit, fitted });
  useEffect(() => {
    live.current = { zoom, fit, fitted };
  }, [zoom, fit, fitted]);

  // "Pinch or ⌘-scroll zooms toward the pointer." Browsers report a pinch as a
  // ctrl-wheel, so both gestures arrive here.
  //
  // This has to be a native listener: React registers wheel passively, so
  // preventDefault() inside an onWheel prop is silently ignored and the browser
  // zooms the whole page instead of the canvas. Two-finger scrolling (no
  // modifier) falls through untouched to overflow-auto, which is what pans the
  // canvas horizontally and vertically.
  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    const onWheel = (event: WheelEvent) => {
      if (!event.metaKey && !event.ctrlKey) return;
      event.preventDefault();
      // Continuous, the way a trackpad pinch reads — the reference sits at
      // values like 142%, which no discrete step would reach. The ⌘+/− keys
      // still walk ZOOM_STEPS.
      const { zoom: current, fit: fitting, fitted: fittedNow } = live.current;
      const from = fitting ? fittedNow : current;
      // Chrome reports deltaY in the zoomed element's own CSS pixels, so it
      // arrives already divided by the current zoom: asking for 12 at 104%
      // delivers 11.54, at 108% 11.11. Left uncorrected the gesture decelerates
      // the further in you go — a pinch worth x2.6 landed at x1.96. Scaling it
      // back keeps the sensitivity even across the range.
      const reported = event.deltaY * (from / 100);
      // A trackpad pinch sends small deltas and a mouse notch sends ~120, so
      // the step is clamped: without it one notch jumped most of the range.
      const delta = Math.max(-50, Math.min(50, reported));
      const factor = Math.exp(-delta / 300);
      const next = Math.round(Math.min(Math.max(from * factor, MIN_ZOOM), MAX_ZOOM));
      if (next === current) return;
      // Write the ref before the store, so the next wheel event compounds from
      // this step instead of from whatever React has committed. Without it a
      // pinch under-advances — measured, 52 steps worth of x2.0 landed at
      // x1.52, because roughly one step in three read a stale zoom.
      live.current = { ...live.current, zoom: next, fit: false };
      set({ zoom: next, fit: false });
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, [set]);
  const width = VIEWPORT_WIDTH[viewport];

  return (
    <div
      ref={frame}
      onPointerDown={onPointerDown}
      onClick={onClick}
      onKeyDown={onKeyDown}
      tabIndex={0}
      data-canvas-frame
      aria-label="Canvas zoom. Scroll, Space-drag or middle-drag pans. Tab to the element on the canvas to see this state, ⌘ Enter selects it, Escape clears."
      className={`relative min-h-0 flex-1 overflow-auto ${BACKGROUNDS[canvas]} ${
        grabbing ? "cursor-grabbing" : ""
      }`}
      style={canvas === "checker" ? CHECKER : undefined}
    >
      {/* `zoom` scales layout as well as paint, so scrollbars stay correct. */}
      <SelectionOverlay />
      <div style={{ zoom: scale / 100 }} className="min-h-full">
        {width === null ? (
          children
        ) : (
          <div
            style={{ width }}
            className="mx-auto min-h-full border-x border-app-line bg-app-canvas"
          >
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
