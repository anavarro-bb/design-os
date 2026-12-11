import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function SwitchDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Sizes">
        <Switch size="sm" defaultChecked />
        <Switch defaultChecked />
      </VariantRow>
      <VariantRow title="States">
        <Label className="flex items-center gap-2">
          <Switch defaultChecked />
          Public statistics
        </Label>
        <Label className="flex items-center gap-2">
          <Switch />
          Auto-save plan
        </Label>
        <Label className="flex items-center gap-2 opacity-50">
          <Switch disabled />
          Disabled
        </Label>
      </VariantRow>
      <VariantRow title="In context">
        <div className="w-72 space-y-3 rounded-lg border p-4">
          <Label className="flex items-center justify-between gap-2">
            Dark mode preview
            <Switch defaultChecked />
          </Label>
          <Label className="flex items-center justify-between gap-2">
            Sync with team workspace
            <Switch />
          </Label>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
