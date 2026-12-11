"use client";

import { useEffect, useRef, useState } from "react";
import { clearPreviewFrame, setPreviewFrame } from "@/lib/preview-frame";
import { DemoFrame } from "./demo-frame";

/**
 * The surface the edited design system renders on: a real same-origin iframe,
 * the way the reference does it. `src` is the page's own surface under /frame,
 * which renders it in its own document, so the preview's token scope and
 * typography are independent of the chrome's — and a popup a preview
 * component opens (Select, DropdownMenu, Popover, Tooltip, HoverCard, Dialog)
 * portals to the frame's own <body> and inherits the preview's tokens instead
 * of the chrome's.
 *
 * The chrome owns that document because it is same-origin: it puts the
 * .preview scope and the system's live overrides on the frame's <body>, and
 * sizes the frame to whatever rendered inside it so the canvas, not the frame,
 * is what scrolls.
 */
export function PreviewCanvas({
  src,
  scheme,
}: {
  src: string;
  scheme?: "light" | "dark";
}) {
  const pinned = scheme === "light" ? "preview-light" : scheme === "dark" ? "preview-dark" : "";
  const frame = useRef<HTMLIFrameElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const iframe = frame.current;
    if (!iframe) return;
    let observer: ResizeObserver | null = null;

    // Called on load and once on mount: a warm cache can finish the frame
    // before React ever attaches a handler, so waiting only for the event
    // leaves the canvas sized to nothing. An iframe that has not committed its
    // response yet still has its blank document, which is not the preview —
    // and one that has committed a streamed response (every /frame route with
    // a dynamic hole is streamed) has the real URL while its <body> is still
    // unparsed. Both are "not ready"; the load event brings this back.
    const attach = () => {
      const doc = iframe.contentDocument;
      if (!doc || doc.URL === "about:blank" || !doc.body) return;
      // The scope lives on the frame's <body>, which is where a preview
      // component's popup portals to, so it inherits the system's tokens.
      doc.body.className = `preview ${pinned}`.trim();
      // The frame document is as tall and as wide as its content (see
      // app/frame/layout.tsx), so its root element's box is the size the canvas
      // must give the frame. A surface wider than the frame — the overview
      // board is a fixed 3000px grid — has to overflow onto the canvas and be
      // panned there, the way it did before the frame existed, rather than
      // scroll inside the frame. Width is compared against the demo frame's own
      // width, not the iframe's, so widening it for the board does not then
      // measure as fluid.
      const measure = () => {
        const demo = iframe.parentElement?.getBoundingClientRect().width ?? 0;
        const content = doc.documentElement.scrollWidth;
        setSize({
          width: content > demo ? content : 0,
          height: doc.documentElement.scrollHeight,
        });
      };
      measure();
      observer?.disconnect();
      observer = new ResizeObserver(measure);
      observer.observe(doc.documentElement);
    };

    // Published as the element, before it is ready: the chrome then always
    // reads this frame's current document instead of one captured at load, so
    // a navigation inside the frame cannot leave the panels on a document that
    // is gone.
    setPreviewFrame(iframe);
    iframe.addEventListener("load", attach);
    attach();
    return () => {
      iframe.removeEventListener("load", attach);
      observer?.disconnect();
      clearPreviewFrame(iframe);
    };
  }, [pinned]);

  return (
    <div className="min-h-full p-10">
      <DemoFrame>
        <iframe
          ref={frame}
          src={src}
          title="Preview iframe"
          data-preview-frame
          style={{ width: size.width || "100%", height: size.height }}
          className="block border-0"
        />
      </DemoFrame>
    </div>
  );
}
