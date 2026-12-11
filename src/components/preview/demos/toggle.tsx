import { Bold, Italic, Underline } from "lucide-react";
import { Toggle } from "@/components/ui/toggle";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function ToggleDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Variants">
        <Toggle aria-label="Bold">
          <Bold size={16} />
        </Toggle>
        <Toggle variant="outline" aria-label="Italic">
          <Italic size={16} />
        </Toggle>
        <Toggle defaultPressed aria-label="Underline">
          <Underline size={16} />
        </Toggle>
      </VariantRow>
      <VariantRow title="Sizes">
        <Toggle size="sm" aria-label="Small">
          <Bold size={14} />
        </Toggle>
        <Toggle aria-label="Default">
          <Bold size={16} />
        </Toggle>
        <Toggle size="lg" aria-label="Large">
          <Bold size={18} />
        </Toggle>
      </VariantRow>
      <VariantRow title="Disabled">
        <Toggle disabled aria-label="Bold (disabled)">
          <Bold size={16} />
        </Toggle>
        <Toggle variant="outline" disabled defaultPressed aria-label="Italic (disabled)">
          <Italic size={16} />
        </Toggle>
      </VariantRow>
      <VariantRow title="In context">
        <div className="flex items-center gap-1 rounded-lg border p-1">
          <Toggle size="sm" defaultPressed aria-label="Bold">
            <Bold size={14} />
          </Toggle>
          <Toggle size="sm" aria-label="Italic">
            <Italic size={14} />
          </Toggle>
          <Toggle size="sm" aria-label="Underline">
            <Underline size={14} />
          </Toggle>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
