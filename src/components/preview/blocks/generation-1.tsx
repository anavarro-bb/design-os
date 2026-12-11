import { ImageIcon, RotateCcw } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";

const VARIANTS = ["Light, neutral base", "Dark, neutral base", "Light, warm accent", "Dark, warm accent"];

export default function Generation1() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-lg space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">4 theme previews generated</p>
          <Button variant="outline" size="sm" className="gap-1.5">
            <RotateCcw size={14} />
            Regenerate
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {VARIANTS.map((label) => (
            <div key={label} className="space-y-1.5">
              <AspectRatio ratio={4 / 3} className="bg-muted text-muted-foreground flex items-center justify-center rounded-lg border">
                <ImageIcon size={20} strokeWidth={1.5} />
              </AspectRatio>
              <p className="text-muted-foreground text-xs">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
