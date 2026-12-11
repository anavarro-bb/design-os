import { Separator } from "@/components/ui/separator";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function SeparatorDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Horizontal">
        <div className="w-72 space-y-3 text-sm">
          <p>Light tokens</p>
          <Separator />
          <p>Dark tokens</p>
        </div>
      </VariantRow>
      <VariantRow title="Vertical">
        <div className="flex h-6 items-center gap-3 text-sm">
          <span>Style</span>
          <Separator orientation="vertical" />
          <span>Color</span>
          <Separator orientation="vertical" />
          <span>Radius</span>
        </div>
      </VariantRow>
      <VariantRow title="In context">
        <div className="w-72 rounded-lg border p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">acme.json</span>
            <span className="text-muted-foreground">2.4 KB</span>
          </div>
          <Separator className="my-3" />
          <div className="flex h-5 items-center gap-2 text-xs text-muted-foreground">
            <span>32 light</span>
            <Separator orientation="vertical" />
            <span>32 dark</span>
            <Separator orientation="vertical" />
            <span>1 override</span>
          </div>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
