import { Image as ImageIcon } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const TILES = [
  { title: "Dashboard template", category: "Admin" },
  { title: "Pricing template", category: "Marketing" },
  { title: "Settings template", category: "Admin" },
  { title: "Onboarding template", category: "Product" },
];

export default function GallerySection8() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Starter templates</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
        {TILES.map((tile) => (
          <div key={tile.title} className="relative overflow-hidden rounded-lg border">
            <AspectRatio ratio={16 / 10} className="bg-muted text-muted-foreground flex items-center justify-center">
              <ImageIcon size={22} strokeWidth={1.5} />
            </AspectRatio>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3">
              <p className="text-xs text-white/70">{tile.category}</p>
              <p className="text-sm font-medium text-white">{tile.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
