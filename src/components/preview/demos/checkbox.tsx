import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function CheckboxDemo() {
  return (
    <VariantGrid>
      <VariantRow title="States">
        <Label className="flex items-center gap-2">
          <Checkbox defaultChecked />
          Checked
        </Label>
        <Label className="flex items-center gap-2">
          <Checkbox />
          Unchecked
        </Label>
        <Label className="flex items-center gap-2">
          <Checkbox indeterminate />
          Indeterminate
        </Label>
        <Label className="flex items-center gap-2 opacity-50">
          <Checkbox disabled />
          Disabled
        </Label>
      </VariantRow>
      <VariantRow title="Invalid">
        <Label className="flex items-center gap-2">
          <Checkbox aria-invalid defaultChecked />
          Required field
        </Label>
      </VariantRow>
      <VariantRow title="In context">
        <div className="w-full max-w-sm rounded-lg border p-4">
          <p className="mb-3 text-sm font-medium">Export tokens</p>
          <div className="flex flex-col gap-2.5">
            <Label className="flex items-center gap-2 text-sm">
              <Checkbox defaultChecked />
              Color tokens
            </Label>
            <Label className="flex items-center gap-2 text-sm">
              <Checkbox defaultChecked />
              Typography tokens
            </Label>
            <Label className="flex items-center gap-2 text-sm opacity-50">
              <Checkbox disabled />
              Motion tokens (not available on this plan)
            </Label>
          </div>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
