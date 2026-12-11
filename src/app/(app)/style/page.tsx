import { PreviewCanvas } from "@/components/preview/preview-canvas";

/**
 * The reference's /style canvas is not a grid of style cards — it is the
 * same create-page demo Overview renders, drawn in the selected style with
 * every token the system has set. The style picker itself lives in the
 * inspector's "Base style" section, not here. The canvas itself renders in the
 * preview frame — see src/app/frame/style/page.tsx.
 */
export default function StylePage() {
  return <PreviewCanvas src="/frame/style" />;
}
