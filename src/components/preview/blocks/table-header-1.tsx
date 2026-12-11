import { Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

export default function TableHeader1() {
  return (
    <div className="flex items-center gap-2 border-b px-6 py-3">
      <InputGroup className="max-w-xs">
        <InputGroupAddon>
          <Search size={14} strokeWidth={1.75} />
        </InputGroupAddon>
        <InputGroupInput placeholder="Search components..." />
      </InputGroup>
      <Button variant="outline" size="sm">
        <SlidersHorizontal size={14} strokeWidth={1.75} />
        Filters
      </Button>
    </div>
  );
}
