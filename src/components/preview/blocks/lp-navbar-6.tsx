import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

export default function LpNavbar6() {
  return (
    <nav className="bg-background flex items-center gap-6 border-b px-6 py-3">
      <span className="text-base font-semibold tracking-tight">Northwind</span>
      <div className="flex items-center gap-5 text-sm">
        <span className="text-muted-foreground">Product</span>
        <span className="text-muted-foreground">Docs</span>
      </div>
      <InputGroup className="ml-auto max-w-56">
        <InputGroupAddon>
          <Search size={14} strokeWidth={1.75} />
        </InputGroupAddon>
        <InputGroupInput placeholder="Search docs..." />
      </InputGroup>
      <Button size="sm">Sign in</Button>
    </nav>
  );
}
