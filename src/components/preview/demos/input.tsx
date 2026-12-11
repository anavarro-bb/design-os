import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MatrixRow, VariantGrid, VariantSection } from "../variant-grid";

export default function InputDemo() {
  return (
    <VariantGrid>
      {/* Input has no variant/size props in this design system — these rows
          vary by type and state instead of a variants × sizes matrix. */}
      <VariantSection title="Default">
        <MatrixRow>
          <Input className="w-64" placeholder="System name" />
          <Input className="w-64" type="email" placeholder="you@example.com" />
        </MatrixRow>
      </VariantSection>

      <VariantSection title="Types">
        <MatrixRow>
          <Input className="w-40" type="number" defaultValue={16} />
          <Input className="w-48" type="search" placeholder="Search tokens" />
          <Input className="w-48" type="password" defaultValue="registry-key" />
          <Input className="w-56" type="url" placeholder="https://registry.dev" />
          <Input className="w-48" type="file" />
        </MatrixRow>
      </VariantSection>

      <VariantSection title="States">
        <MatrixRow>
          <Input className="w-48" placeholder="Disabled" disabled />
          <Input className="w-48" placeholder="Invalid" aria-invalid />
        </MatrixRow>
      </VariantSection>

      <VariantSection title="With Label">
        <div className="grid w-64 gap-2">
          <Label htmlFor="slug">Slug</Label>
          <Input id="slug" defaultValue="acme" />
        </div>
      </VariantSection>

      <VariantSection title="In Context">
        <div className="grid w-72 gap-2 rounded-lg border p-3">
          <Label htmlFor="theme-name">Theme name</Label>
          <Input id="theme-name" defaultValue="Midnight" />
          <p className="text-muted-foreground text-xs">Appears in the theme switcher and exports.</p>
        </div>
      </VariantSection>
    </VariantGrid>
  );
}
