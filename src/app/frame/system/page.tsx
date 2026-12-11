import { SystemPreview } from "@/components/preview/system-preview";

/** Every token page previews the system itself, so one route serves them all. */
export default function SystemFrame() {
  return <SystemPreview />;
}
