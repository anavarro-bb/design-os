import { Image as ImageIcon } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const COLUMNS = [
  { label: "Component sheet, light", ratio: 3 / 4 },
  { label: "Component sheet, dark", ratio: 3 / 4 },
];

export default function GallerySection6() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Side by side in both themes</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2">
        {COLUMNS.map((col) => (
          <AspectRatio key={col.label} ratio={col.ratio} className="bg-muted text-muted-foreground flex items-center justify-center rounded-lg border">
            <div className="flex flex-col items-center gap-1.5">
              <ImageIcon size={22} strokeWidth={1.5} />
              <span className="text-xs">{col.label}</span>
            </div>
          </AspectRatio>
        ))}
      </div>
    </div>
  );
}
