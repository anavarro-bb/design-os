import { Button } from "@/components/ui/button";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

export default function LpNavbar7() {
  return (
    <nav className="bg-background flex items-center gap-6 border-b px-6 py-3">
      <span className="text-base font-semibold tracking-tight">Northwind</span>
      <div className="flex items-center gap-5 text-sm">
        <span className="text-muted-foreground">Product</span>
        <span className="text-muted-foreground">Pricing</span>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <NativeSelect size="sm" defaultValue="en" aria-label="Language">
          <NativeSelectOption value="en">EN</NativeSelectOption>
          <NativeSelectOption value="es">ES</NativeSelectOption>
          <NativeSelectOption value="fr">FR</NativeSelectOption>
        </NativeSelect>
        <Button size="sm">Get started</Button>
      </div>
    </nav>
  );
}
