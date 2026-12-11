import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

/** Two stat tiles sized to sit side by side in one board row. */
export function CardBalance() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <Card>
        <CardContent className="space-y-1">
          <p className="text-muted-foreground text-xs">Card Balance</p>
          <p className="text-xl font-semibold">US$12.94</p>
          <p className="text-muted-foreground text-xs">US$11,337.06 Available</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="space-y-1">
          <p className="text-muted-foreground text-xs">Payment Due</p>
          <p className="text-xl font-semibold">1 Apr</p>
          <Button variant="outline" size="sm" className="mt-1">
            Pay Early
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
