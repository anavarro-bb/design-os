import { Slider } from "@/components/ui/slider";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function SliderDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Single value">
        <div className="w-72">
          <Slider defaultValue={[62]} max={100} step={1} />
        </div>
      </VariantRow>
      <VariantRow title="Range">
        <div className="w-72">
          <Slider defaultValue={[20, 80]} max={100} step={5} />
        </div>
      </VariantRow>
      <VariantRow title="Disabled">
        <div className="w-72">
          <Slider defaultValue={[40]} max={100} disabled />
        </div>
      </VariantRow>
      <VariantRow title="In context">
        <div className="w-72 space-y-1.5 rounded-lg border p-4">
          <div className="flex items-center justify-between text-sm">
            <span>Corner radius</span>
            <span className="text-muted-foreground">10px</span>
          </div>
          <Slider defaultValue={[10]} max={16} step={1} />
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
