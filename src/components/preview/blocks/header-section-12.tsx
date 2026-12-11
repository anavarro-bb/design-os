import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function HeaderSection12() {
  return (
    <div className="bg-background flex items-center gap-4 border-b px-6 py-4">
      <Button variant="ghost" size="icon-sm" aria-label="Back">
        <ArrowLeft size={16} strokeWidth={1.75} />
      </Button>
      <div>
        <p className="text-muted-foreground text-xs">Registry / exports</p>
        <h1 className="text-lg font-semibold tracking-tight">system-v2.json</h1>
      </div>
      <Badge variant="secondary" className="ml-auto">In progress</Badge>
    </div>
  );
}
