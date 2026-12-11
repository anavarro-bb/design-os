import { Image as ImageIcon } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const TILES = [
  { label: "Dashboard, light", ratio: 4 / 3, span: "sm:col-span-2 sm:row-span-2" },
  { label: "Button states", ratio: 1, span: "" },
  { label: "Color scale", ratio: 1, span: "" },
  { label: "Card anatomy", ratio: 16 / 9, span: "sm:col-span-2" },
];

export default function GallerySection1() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-muted-foreground text-sm font-medium">Gallery</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">Components in the wild</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-3">
        {TILES.map((tile) => (
          <div key={tile.label} className={tile.span}>
            <AspectRatio ratio={tile.ratio} className="bg-muted text-muted-foreground flex h-full items-center justify-center rounded-lg border">
              <div className="flex flex-col items-center gap-1.5">
                <ImageIcon size={18} strokeWidth={1.5} />
                <span className="text-xs">{tile.label}</span>
              </div>
            </AspectRatio>
          </div>
        ))}
      </div>
    </div>
  );
}
