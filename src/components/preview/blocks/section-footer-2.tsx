import { Archive, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function SectionFooter2() {
  return (
    <div className="flex items-center justify-between border-t bg-muted/40 px-6 py-3">
      <p className="text-sm font-medium">4 components selected</p>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          <Archive size={14} strokeWidth={1.75} />
          Archive
        </Button>
        <Separator orientation="vertical" className="h-5" />
        <Button variant="outline" size="sm" className="text-destructive">
          <Trash2 size={14} strokeWidth={1.75} />
          Delete
        </Button>
      </div>
    </div>
  );
}
