import { Columns3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const COLUMNS = [
  { key: "owner", label: "Owner", checked: true },
  { key: "status", label: "Status", checked: true },
  { key: "usage", label: "Usage", checked: false },
];

export default function TableHeader3() {
  return (
    <div className="flex items-center justify-between border-b px-6 py-3">
      <p className="text-sm font-medium">Components</p>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="outline" size="sm">
              <Columns3 size={14} strokeWidth={1.75} />
              Columns
            </Button>
          }
        />
        <DropdownMenuContent align="end">
          {COLUMNS.map((c) => (
            <DropdownMenuCheckboxItem key={c.key} checked={c.checked}>
              {c.label}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
