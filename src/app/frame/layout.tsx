import type { ReactNode } from "react";
import { FrameBridge } from "@/components/preview/frame-bridge";
import { SystemStyle } from "@/components/preview/system-style";
// The inspector writes its utilities onto elements in this document alone.
import "../../styles/inspector-utilities.css";

/**
 * The preview frame's document. It shares the root layout — the same fonts,
 * the same stylesheet, the same theme out of localStorage — and renders the
 * design system on its own, without the chrome around it.
 *
 * The chrome puts the .preview scope on this document's <body> (see
 * preview-canvas.tsx), so every popup portalled there — base-ui portals to the
 * owner document's body — inherits the system's tokens instead of the chrome's.
 * The scope is repeated on the content below because the root layout's .shell
 * sits between body and it, and the preview's typography is its own, not the
 * chrome's 11px UI scale.
 *
 * The body is left transparent rather than painting var(--background): the
 * reference draws its board and its component canvases on the app canvas, and
 * .preview has no background of its own for the reason preview-theme.css
 * records — a white card has to stay visible against the surface behind it.
 * The board paints its own bg-muted / dark:bg-background over the whole frame.
 */
export default function FrameLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {/* The chrome is a fixed-height app that never scrolls its body; this
          document is exactly as tall as what rendered, which is the height the
          canvas gives the frame. */}
      <style>
        {"html,body{height:auto;overflow:visible;background:transparent}"}
      </style>
      <SystemStyle />
      <FrameBridge />
      <div className="preview">{children}</div>
    </>
  );
}
