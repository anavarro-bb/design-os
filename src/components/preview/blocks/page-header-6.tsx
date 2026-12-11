import { Search } from "lucide-react";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

export default function PageHeader6() {
  return (
    <div className="bg-background px-6 py-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight">Registry</h1>
        <InputGroup className="w-56">
          <InputGroupAddon>
            <Search size={14} strokeWidth={1.75} />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search components..." />
        </InputGroup>
      </div>
      <p className="text-muted-foreground mt-1 text-sm">128 components across 9 categories.</p>
    </div>
  );
}
