import { ImageIcon } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { VariantGrid, VariantRow } from "../variant-grid";

const Fill = ({ label }: { label: string }) => (
  <div className="bg-muted text-muted-foreground flex size-full items-center justify-center rounded-lg text-sm">
    {label}
  </div>
);

export default function AspectRatioDemo() {
  return (
    <VariantGrid>
      <VariantRow title="16 / 9">
        <div className="w-80">
          <AspectRatio ratio={16 / 9}>
            <Fill label="16 / 9" />
          </AspectRatio>
        </div>
      </VariantRow>
      <VariantRow title="1 / 1 and 4 / 3">
        <div className="w-40">
          <AspectRatio ratio={1}>
            <Fill label="1 / 1" />
          </AspectRatio>
        </div>
        <div className="w-56">
          <AspectRatio ratio={4 / 3}>
            <Fill label="4 / 3" />
          </AspectRatio>
        </div>
      </VariantRow>
      <VariantRow title="Fill axis">
        <div className="w-56">
          <AspectRatio ratio={16 / 9}>
            <Fill label="Fill width" />
          </AspectRatio>
        </div>
        <div className="w-32">
          <AspectRatio ratio={9 / 16}>
            <Fill label="Fill height" />
          </AspectRatio>
        </div>
      </VariantRow>
      <VariantRow title="Ultra-wide (21 / 9)">
        <div className="w-96">
          <AspectRatio ratio={21 / 9}>
            <Fill label="21 / 9" />
          </AspectRatio>
        </div>
      </VariantRow>
      <VariantRow title="In context">
        <div className="w-56 overflow-hidden rounded-lg border">
          <AspectRatio ratio={16 / 9}>
            <div className="flex size-full items-center justify-center bg-muted">
              <ImageIcon className="size-6 text-muted-foreground" />
            </div>
          </AspectRatio>
          <div className="flex items-center justify-between p-2.5">
            <span className="text-sm font-medium">Registry thumbnail</span>
            <Badge variant="outline">PNG</Badge>
          </div>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
