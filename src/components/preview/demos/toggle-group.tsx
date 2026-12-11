import { AlignCenter, AlignLeft, AlignRight, Bold, Italic, Underline } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function ToggleGroupDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Default">
        <ToggleGroup defaultValue={["left"]}>
          <ToggleGroupItem value="left" aria-label="Align left">
            <AlignLeft size={16} />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" aria-label="Align center">
            <AlignCenter size={16} />
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="Align right">
            <AlignRight size={16} />
          </ToggleGroupItem>
        </ToggleGroup>
      </VariantRow>
      <VariantRow title="Outline">
        <ToggleGroup variant="outline" defaultValue={["center"]}>
          <ToggleGroupItem value="left" aria-label="Align left">
            <AlignLeft size={16} />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" aria-label="Align center">
            <AlignCenter size={16} />
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="Align right">
            <AlignRight size={16} />
          </ToggleGroupItem>
        </ToggleGroup>
      </VariantRow>
      <VariantRow title="Multiple selection">
        <ToggleGroup defaultValue={["bold", "italic"]}>
          <ToggleGroupItem value="bold" aria-label="Bold">
            <Bold size={16} />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic">
            <Italic size={16} />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Underline">
            <Underline size={16} />
          </ToggleGroupItem>
        </ToggleGroup>
      </VariantRow>
      <VariantRow title="In context">
        <div className="flex items-center justify-between rounded-lg border p-2">
          <span className="text-sm">Paragraph alignment</span>
          <ToggleGroup variant="outline" size="sm" defaultValue={["left"]}>
            <ToggleGroupItem value="left" aria-label="Align left">
              <AlignLeft size={14} />
            </ToggleGroupItem>
            <ToggleGroupItem value="center" aria-label="Align center">
              <AlignCenter size={14} />
            </ToggleGroupItem>
            <ToggleGroupItem value="right" aria-label="Align right">
              <AlignRight size={14} />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
