import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function LabelDemo() {
  return (
    <VariantGrid>
      <VariantRow title="With input">
        <div className="grid w-64 gap-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" defaultValue="Acme" />
        </div>
      </VariantRow>
      <VariantRow title="With control">
        <Label className="flex items-center gap-2">
          <Checkbox defaultChecked />
          Include dark tokens in export
        </Label>
      </VariantRow>
      <VariantRow title="Disabled">
        <Label className="flex items-center gap-2 opacity-50">
          <Checkbox disabled />
          Locked by the base template
        </Label>
      </VariantRow>
      <VariantRow title="In context">
        <div className="grid w-72 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="registry-name">Registry name</Label>
            <Input id="registry-name" defaultValue="acme.json" />
          </div>
          <Label className="flex items-center gap-2">
            <Checkbox defaultChecked />
            Share with team on export
          </Label>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
