"use client";

import type { ReactNode } from "react";
import { PreviewCanvas } from "@/components/preview/preview-canvas";
import { useCanvasView } from "@/lib/canvas-view";

/** Token pages show either their documentation or the system itself. The
 *  system renders in the preview frame — see src/app/frame/[[...rest]]. */
export function EditorCanvas({ children }: { children: ReactNode }) {
  const { view } = useCanvasView();

  if (view === "Preview") return <PreviewCanvas src="/frame/system" />;
  return <>{children}</>;
}
