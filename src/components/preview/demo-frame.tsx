"use client";

import { useRef, useState, type ReactNode } from "react";

const DEFAULT_WIDTH = 1120;
const MIN_WIDTH = 320;

/** The demo surface, resizable by its hairline. "Drag the hairline,
 *  double-click to reset." */
export function DemoFrame({ children }: { children: ReactNode }) {
  const [width, setWidth] = useState(DEFAULT_WIDTH);
  const frame = useRef<HTMLDivElement>(null);

  const onPointerDown = (event: React.PointerEvent) => {
    event.preventDefault();
    const startX = event.clientX;
    const startWidth = frame.current?.getBoundingClientRect().width ?? width;
    const move = (next: PointerEvent) =>
      setWidth(Math.max(MIN_WIDTH, Math.round(startWidth + (next.clientX - startX) * 2)));
    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
  };

  return (
    <div
      role="group"
      aria-label="Preview iframe"
      title="Frame geometry for the demo surface"
      className="flex min-w-0 items-center gap-2"
    >
      <div
        ref={frame}
        style={{ width: `min(100%, ${width}px)` }}
        className="min-w-0 flex-1"
      >
        {children}
      </div>
      <button
        type="button"
        aria-label="Resize demo panels"
        title="Drag the hairline, double-click to reset"
        onPointerDown={onPointerDown}
        onDoubleClick={() => setWidth(DEFAULT_WIDTH)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") setWidth((w) => Math.max(MIN_WIDTH, w - 40));
          if (event.key === "ArrowRight") setWidth((w) => w + 40);
        }}
        className="h-16 w-1.5 shrink-0 cursor-col-resize rounded-full bg-app-line hover:bg-app-line-strong"
      />
      <span className="sr-only" aria-live="polite">
        Every preview renders inside the iframe at {width}px
      </span>
    </div>
  );
}
