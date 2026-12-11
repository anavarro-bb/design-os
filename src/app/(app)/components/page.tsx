import { PreviewCanvas } from "@/components/preview/preview-canvas";

/** All components: every registry component previewed at a glance, inside the
 *  preview frame — see src/app/frame/components/page.tsx. */
export default function AllComponentsPage() {
  return <PreviewCanvas src="/frame/components" />;
}
