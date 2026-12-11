import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { LayoutGrid, List } from "lucide-react";

export default function PageHeader8() {
  return (
    <div className="bg-background px-6 py-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Blocks</h1>
          <p className="text-muted-foreground mt-1 text-sm">Browse ready-made sections for your product.</p>
        </div>
        <div className="flex items-center gap-2">
          <ToggleGroup variant="outline" defaultValue={["grid"]}>
            <ToggleGroupItem value="grid" aria-label="Grid view">
              <LayoutGrid size={14} strokeWidth={1.75} />
            </ToggleGroupItem>
            <ToggleGroupItem value="list" aria-label="List view">
              <List size={14} strokeWidth={1.75} />
            </ToggleGroupItem>
          </ToggleGroup>
          <Button size="sm">New block</Button>
        </div>
      </div>
    </div>
  );
}
