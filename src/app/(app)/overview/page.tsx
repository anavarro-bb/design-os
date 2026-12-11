import { PreviewCanvas } from "@/components/preview/preview-canvas";

/** The board: one column per group, the way the reference lays the canvas out.
 *  It renders inside the preview frame — see src/app/frame/overview/page.tsx. */
export default function OverviewPage() {
  return <PreviewCanvas src="/frame/overview" />;
}
