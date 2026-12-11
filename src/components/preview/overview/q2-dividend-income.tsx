import { X } from "lucide-react";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

/** A dismissible holdings breakdown: each position with its payout trend. */
const HOLDINGS = [
  { name: "Vanguard VIG", shares: "450 Shares", bars: [40, 55, 45, 70, 90], amount: "$1,842.10" },
  { name: "S&P 500 VOO", shares: "112 Shares", bars: [30, 45, 65, 50, 75], amount: "$928.40" },
  { name: "Apple AAPL", shares: "85 Shares", bars: [55, 35, 60, 45, 80], amount: "$340.00" },
  { name: "Realty Income", shares: "320 Shares", bars: [50, 60, 40, 70, 85], amount: "$1,139.50" },
];

export function Q2DividendIncome() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Q2 Dividend Income</CardTitle>
        <CardDescription>Quarterly dividend payouts across your portfolio holdings.</CardDescription>
        <CardAction>
          <Button variant="ghost" size="icon-sm" aria-label="Dismiss">
            <X />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-2">
        {HOLDINGS.map((holding) => (
          <div key={holding.name} className="bg-muted/50 flex items-center gap-3 rounded-lg px-3 py-2">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{holding.name}</p>
              <p className="text-muted-foreground text-xs">{holding.shares}</p>
            </div>
            <div className="flex h-6 shrink-0 items-end gap-0.5" aria-hidden>
              {holding.bars.map((height, index) => (
                <span
                  key={index}
                  style={{ height: `${height}%` }}
                  className="bg-foreground/70 w-1 rounded-[1px]"
                />
              ))}
            </div>
            <p className="shrink-0 text-sm font-medium tabular-nums">{holding.amount}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
