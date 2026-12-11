import { ArrowRight, Blocks } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Cards3() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-sm">
        <CardHeader>
          <div className="bg-primary/10 text-primary grid size-9 place-items-center rounded-lg">
            <Blocks size={18} strokeWidth={1.75} />
          </div>
          <CardTitle className="mt-2">ProBlocks</CardTitle>
          <CardDescription>Pre-built sections wired to your tokens.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Blocks available</span>
            <Badge variant="secondary">70</Badge>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Categories</span>
            <Badge variant="secondary">14</Badge>
          </div>
          <a href="#" className="text-primary mt-1 flex items-center gap-1 text-sm font-medium">
            Browse the library
            <ArrowRight size={14} strokeWidth={2} />
          </a>
        </CardContent>
      </Card>
    </div>
  );
}
