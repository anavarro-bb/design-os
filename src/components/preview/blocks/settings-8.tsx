import { Button } from "@/components/ui/button";
import { FieldDescription, FieldTitle } from "@/components/ui/field";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export default function Settings8() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-lg">
        <FieldTitle className="text-base">Appearance</FieldTitle>
        <p className="text-muted-foreground mt-1 text-sm">Choose how the registry preview renders for you.</p>
        <div className="mt-5">
          <p className="text-sm font-medium">Theme</p>
          <ToggleGroup variant="outline" className="mt-2">
            <ToggleGroupItem value="light">Light</ToggleGroupItem>
            <ToggleGroupItem value="dark">Dark</ToggleGroupItem>
            <ToggleGroupItem value="system">System</ToggleGroupItem>
          </ToggleGroup>
          <FieldDescription className="mt-2">System follows your OS setting.</FieldDescription>
        </div>
        <div className="mt-5">
          <p className="text-sm font-medium">Density</p>
          <ToggleGroup variant="outline" className="mt-2">
            <ToggleGroupItem value="compact">Compact</ToggleGroupItem>
            <ToggleGroupItem value="comfortable">Comfortable</ToggleGroupItem>
          </ToggleGroup>
        </div>
        <div className="mt-6 flex justify-end">
          <Button>Save appearance</Button>
        </div>
      </div>
    </div>
  );
}
