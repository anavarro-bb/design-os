import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function RadioGroupDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Default">
        <RadioGroup defaultValue="nova" className="gap-2">
          <Label className="flex items-center gap-2">
            <RadioGroupItem value="nova" />
            Nova
          </Label>
          <Label className="flex items-center gap-2">
            <RadioGroupItem value="classic" />
            Classic
          </Label>
          <Label className="flex items-center gap-2 opacity-50">
            <RadioGroupItem value="editorial" disabled />
            Editorial (Pro)
          </Label>
        </RadioGroup>
      </VariantRow>
      <VariantRow title="Horizontal">
        <RadioGroup defaultValue="light" className="flex w-auto gap-4">
          <Label className="flex items-center gap-2">
            <RadioGroupItem value="light" />
            Light
          </Label>
          <Label className="flex items-center gap-2">
            <RadioGroupItem value="dark" />
            Dark
          </Label>
          <Label className="flex items-center gap-2">
            <RadioGroupItem value="system" />
            System
          </Label>
        </RadioGroup>
      </VariantRow>
      <VariantRow title="In context">
        <div className="w-72 rounded-lg border p-4">
          <p className="mb-3 text-sm font-medium">Export target</p>
          <RadioGroup defaultValue="json" className="gap-2">
            <Label className="flex items-center gap-2">
              <RadioGroupItem value="json" />
              JSON registry
            </Label>
            <Label className="flex items-center gap-2">
              <RadioGroupItem value="css" />
              CSS variables
            </Label>
          </RadioGroup>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
