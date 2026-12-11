import { Image as ImageIcon } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const TILES = ["Token palette", "Spacing scale", "Typography ramp", "Icon set", "Shadow levels", "Radius scale"];

export default function GallerySection2() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Every token, visualized</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
        {TILES.map((label) => (
          <AspectRatio key={label} ratio={1} className="bg-muted text-muted-foreground flex items-center justify-center rounded-lg border">
            <div className="flex flex-col items-center gap-1.5">
              <ImageIcon size={18} strokeWidth={1.5} />
              <span className="text-xs">{label}</span>
            </div>
          </AspectRatio>
        ))}
      </div>
    </div>
  );
}
