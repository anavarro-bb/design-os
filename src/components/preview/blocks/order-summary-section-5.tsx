import { CalendarClock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function OrderSummarySection5() {
  return (
    <div className="px-6 py-10">
      <Card size="sm" className="mx-auto max-w-xs">
        <CardHeader>
          <CardTitle>Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">3 items</span>
            <span>$96.50</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Shipping</span>
            <span>Free</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between font-semibold">
            <span>Total</span>
            <span>$96.50</span>
          </div>
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-muted/50 p-2.5 text-xs text-muted-foreground">
            <CalendarClock size={14} />
            Estimated delivery: Nov 29 – Dec 2
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
