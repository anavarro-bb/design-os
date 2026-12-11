import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const CHIPS = ["12 registries", "3 pending reviews", "48 tokens synced"];

export default function HeaderSection17() {
  return (
    <div className="bg-background flex flex-wrap items-center justify-between gap-4 border-b px-6 py-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Workspace overview</h1>
        <div className="mt-2 flex flex-wrap gap-2">
          {CHIPS.map((chip) => (
            <Badge key={chip} variant="outline">
              {chip}
            </Badge>
          ))}
        </div>
      </div>
      <Button size="sm">New registry</Button>
    </div>
  );
}
