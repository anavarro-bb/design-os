import { CalendarRange } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

export default function TableHeader5() {
  return (
    <div className="flex items-center justify-between border-b px-6 py-3">
      <p className="text-sm font-medium">Install events</p>
      <div className="flex items-center gap-2">
        <InputGroup className="w-36">
          <InputGroupAddon>
            <CalendarRange size={14} strokeWidth={1.75} />
          </InputGroupAddon>
          <InputGroupInput defaultValue="Nov 1" />
        </InputGroup>
        <span className="text-muted-foreground text-sm">to</span>
        <InputGroup className="w-36">
          <InputGroupInput defaultValue="Nov 30" />
        </InputGroup>
        <Button variant="outline" size="sm">Apply</Button>
      </div>
    </div>
  );
}
