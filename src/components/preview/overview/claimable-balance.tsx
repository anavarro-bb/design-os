import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const ROWS = [
  ["Net Royalties", "$0.00"],
  ["Processing Fee", "-$0.00"],
  ["Total Ready to Claim", "$0.00 USD"],
];

export function ClaimableBalance() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-muted-foreground text-sm font-normal">
          Claimable Balance
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-4xl font-semibold">$0.00</p>
        {/* The reference leads this badge with a status dot. */}
        <Badge variant="secondary">
          <span className="bg-muted-foreground size-1.5 rounded-full" aria-hidden />
          Pending Setup
        </Badge>
        <Separator />
        <dl className="space-y-2 text-sm">
          {ROWS.map(([label, value], i) => (
            <div key={label} className="flex justify-between gap-2">
              <dt
                className={`min-w-0 truncate ${i === ROWS.length - 1 ? "font-medium" : "text-muted-foreground"}`}
              >
                {label}
              </dt>
              <dd className={`shrink-0 ${i === ROWS.length - 1 ? "font-medium" : ""}`}>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="text-muted-foreground text-xs">
          Once your bank is connected, balances over $10.00 are automatically eligible for monthly
          distribution on the 15th of each month.
        </p>
      </CardContent>
    </Card>
  );
}
