import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TableHeader2() {
  return (
    <div className="flex items-center justify-between border-b bg-muted/40 px-6 py-3">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon-sm" aria-label="Clear selection">
          <X size={14} strokeWidth={1.75} />
        </Button>
        <p className="text-sm font-medium">6 rows selected</p>
      </div>
      <div className="flex gap-2">
        <Button variant="outline" size="sm">Export</Button>
        <Button variant="outline" size="sm" className="text-destructive">Remove</Button>
      </div>
    </div>
  );
}
