import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function ProgressDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Values">
        <div className="w-72 space-y-4">
          <Progress value={18} />
          <Progress value={54} />
          <Progress value={92} />
        </div>
      </VariantRow>
      <VariantRow title="With label and value">
        <div className="w-72">
          <Progress value={67}>
            <div className="mb-1.5 flex items-center">
              <ProgressLabel>Generating variants</ProgressLabel>
              <ProgressValue />
            </div>
          </Progress>
        </div>
      </VariantRow>
      <VariantRow title="In context">
        <div className="w-72 space-y-2 rounded-lg border p-4">
          <div className="flex items-center justify-between text-sm">
            <span>Exporting registry.json</span>
            <span className="text-muted-foreground">82%</span>
          </div>
          <Progress value={82} />
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
