"use client";

import { useCallback, useEffect, useState } from "react";
import { useCanvasView } from "@/lib/canvas-view";
import { useHoveredLayer, useLayerSelection, type SelectedLayer } from "@/lib/layer-selection";
import { previewDocument } from "@/lib/preview-frame";

const round = (value: number) => (Number.isInteger(value) ? value : +value.toFixed(1));

type Rect = {
  top: number;
  left: number;
  width: number;
  height: number;
  /** The element's own size, which the badge prints: the box above is scaled by
   *  the canvas's zoom, and the reference reports the element, not the zoom. */
  size: string;
};

/**
 * The reference annotates the element under the pointer as well as the selected
 * one, which is what makes the badges visible without selecting anything.
 *
 * Selection is the stronger of the two: it keeps the 2px outline, a hovered
 * element gets a hairline, and while the pointer is on the selected element
 * only its own annotation is drawn.
 */
export function SelectionOverlay() {
  const { selected } = useLayerSelection();
  const hovered = useHoveredLayer();

  return (
    <>
      {hovered && hovered.id !== selected?.id ? <Annotation layer={hovered} /> : null}
      {selected ? <Annotation layer={selected} strong /> : null}
    </>
  );
}

/** Outlines one layer and labels it with its name and its measured size, as
 *  "Button" and "66.8 × 32". */
function Annotation({ layer, strong }: { layer: SelectedLayer; strong?: boolean }) {
  const [rect, setRect] = useState<Rect | null>(null);
  const { zoom, fit } = useCanvasView();

  const measure = useCallback(() => {
    const element = previewDocument().querySelector<HTMLElement>(
      `[data-layer-id="${layer.id}"]`,
    );
    // The preview renders in an iframe, so the element's own box is in the
    // frame's coordinates and its CSS pixels: the frame element places it on
    // the canvas, and the canvas's zoom scales it.
    const view = element?.ownerDocument.defaultView;
    const host = view?.frameElement as HTMLElement | null;
    const frame = (host ?? element)?.closest<HTMLElement>("[data-canvas-frame]");
    if (!element || !frame) {
      setRect(null);
      return;
    }
    const box = element.getBoundingClientRect();
    const origin = frame.getBoundingClientRect();
    const hostBox = host?.getBoundingClientRect();
    // The frame keeps its own CSS pixels under the canvas's zoom (its window
    // still reports the unscaled width), so the ratio of the two is the scale.
    const scale = hostBox && view ? hostBox.width / (view.innerWidth || hostBox.width) : 1;
    setRect({
      top: (hostBox?.top ?? 0) + box.top * scale - origin.top + frame.scrollTop,
      left: (hostBox?.left ?? 0) + box.left * scale - origin.left + frame.scrollLeft,
      width: box.width * scale,
      height: box.height * scale,
      // One decimal only when the measurement has one, as the reference prints it.
      size: `${round(box.width)} × ${round(box.height)}`,
    });
  }, [layer.id]);

  useEffect(() => {
    // Hover has to land on the frame the pointer is already over, so the first
    // pass is the next paint rather than a timeout; the delayed one catches a
    // selection whose element is still being rendered.
    const frame = window.requestAnimationFrame(measure);
    const id = window.setTimeout(measure, 60);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(id);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
    // Zoom is in the deps because it moves the element on screen without
    // resizing or scrolling anything: nothing else would re-measure.
  }, [measure, zoom, fit]);

  if (!rect) return null;

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute z-20 outline-app-indicator ${
        strong ? "outline-2" : "outline-1"
      }`}
      style={{ top: rect.top, left: rect.left, width: rect.width, height: rect.height }}
    >
      <span className="absolute -top-[18px] left-0 rounded-[3px] bg-app-indicator px-1 text-app-ui-sm whitespace-nowrap text-white">
        {layer.name}
      </span>
      <span className="absolute -bottom-[18px] left-1/2 -translate-x-1/2 rounded-[3px] bg-app-indicator px-1 font-app-mono text-app-ui-sm whitespace-nowrap text-white">
        {rect.size}
      </span>
    </div>
  );
}
