import { Image as ImageIcon } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";

const TILES = ["Auth flow", "Billing flow", "Invite flow", "Export flow", "Search flow", "Settings flow"];

export default function GallerySection9() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Flows built from the registry</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
        {TILES.map((label) => (
          <AspectRatio key={label} ratio={4 / 3} className="bg-muted text-muted-foreground flex items-center justify-center rounded-lg border">
            <div className="flex flex-col items-center gap-1.5">
              <ImageIcon size={18} strokeWidth={1.5} />
              <span className="text-xs">{label}</span>
            </div>
          </AspectRatio>
        ))}
      </div>
      <div className="mt-8 flex justify-center">
        <Button variant="outline">View all flows</Button>
      </div>
    </div>
  );
}
