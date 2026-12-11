import { ChevronLeft, ChevronRight, Copy, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

export default function Generation3() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-lg">
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <p className="text-sm font-medium">Component description · variant 2 of 3</p>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon-xs" aria-label="Previous variant">
              <ChevronLeft />
            </Button>
            <Button variant="ghost" size="icon-xs" aria-label="Next variant">
              <ChevronRight />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm">
            A compact badge for surfacing status inline with text. Supports six semantic variants
            and scales down to a 20px pill for dense tables.
          </p>
        </CardContent>
        <CardFooter className="gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <RotateCcw size={14} />
            Regenerate
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Copy size={14} />
            Copy
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
