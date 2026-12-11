import { Image as ImageIcon } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const THUMBS = ["Overview", "Token panel", "Component tree", "Export log"];

export default function GallerySection7() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Inside the editor</h2>
      </div>
      <div className="mx-auto mt-10 max-w-3xl">
        <AspectRatio ratio={16 / 9} className="bg-muted text-muted-foreground flex items-center justify-center rounded-lg border">
          <div className="flex flex-col items-center gap-1.5">
            <ImageIcon size={28} strokeWidth={1.5} />
            <span className="text-sm">Overview</span>
          </div>
        </AspectRatio>
        <div className="mt-3 grid grid-cols-4 gap-3">
          {THUMBS.map((label, i) => (
            <AspectRatio
              key={label}
              ratio={16 / 9}
              className={`bg-muted text-muted-foreground flex items-center justify-center rounded-md border ${i === 0 ? "ring-primary ring-2" : ""}`}
            >
              <span className="text-[10px]">{label}</span>
            </AspectRatio>
          ))}
        </div>
      </div>
    </div>
  );
}
