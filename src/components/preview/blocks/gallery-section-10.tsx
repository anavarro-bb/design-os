import { Image as ImageIcon } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";

const TILES = [
  { label: "Data table", badge: "Table" },
  { label: "Command menu", badge: "Overlay" },
  { label: "Stat tile", badge: "Chart" },
  { label: "Drag list", badge: "Interaction" },
];

export default function GallerySection10() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Patterns, tagged by type</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-4">
        {TILES.map((tile) => (
          <div key={tile.label} className="space-y-1.5">
            <AspectRatio ratio={1} className="bg-muted text-muted-foreground flex items-center justify-center rounded-lg border">
              <ImageIcon size={18} strokeWidth={1.5} />
            </AspectRatio>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium">{tile.label}</span>
              <Badge variant="secondary">{tile.badge}</Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
