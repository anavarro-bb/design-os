import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "@/components/ui/native-select";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function NativeSelectDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Default">
        <NativeSelect className="w-56" defaultValue="inter">
          <NativeSelectOptGroup label="Sans">
            <NativeSelectOption value="inter">Inter</NativeSelectOption>
            <NativeSelectOption value="geist">Geist</NativeSelectOption>
            <NativeSelectOption value="manrope">Manrope</NativeSelectOption>
          </NativeSelectOptGroup>
          <NativeSelectOptGroup label="Serif">
            <NativeSelectOption value="lora">Lora</NativeSelectOption>
            <NativeSelectOption value="garamond">EB Garamond</NativeSelectOption>
          </NativeSelectOptGroup>
        </NativeSelect>
      </VariantRow>
      <VariantRow title="Sizes">
        <NativeSelect className="w-40" size="sm" defaultValue="sm">
          <NativeSelectOption value="sm">Small</NativeSelectOption>
        </NativeSelect>
        <NativeSelect className="w-40" defaultValue="default">
          <NativeSelectOption value="default">Default</NativeSelectOption>
        </NativeSelect>
      </VariantRow>
      <VariantRow title="Disabled">
        <NativeSelect className="w-56" disabled>
          <NativeSelectOption value="x">Unavailable</NativeSelectOption>
        </NativeSelect>
      </VariantRow>
      <VariantRow title="In context">
        <div className="grid w-56 gap-2">
          <Label htmlFor="export-format">Export format</Label>
          <NativeSelect id="export-format" className="w-full" defaultValue="json">
            <NativeSelectOption value="json">JSON</NativeSelectOption>
            <NativeSelectOption value="css">CSS variables</NativeSelectOption>
            <NativeSelectOption value="tailwind">Tailwind config</NativeSelectOption>
          </NativeSelect>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
