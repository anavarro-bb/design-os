import { Car, Coffee, CreditCard, MoreHorizontal, Store, Tv } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";

const TX = [
  { name: "Blue Bottle Coffee", kind: "Food & Drink", when: "Today, 10:24 AM", amount: "-$6.50", Icon: Coffee },
  { name: "Whole Foods Market", kind: "Groceries", when: "Yesterday", amount: "-$142.30", Icon: Store },
  { name: "Stripe Payout", kind: "Income", when: "Oct 12", amount: "+$4,200.00", Icon: CreditCard },
  { name: "Uber Technologies", kind: "Transport", when: "Oct 11", amount: "-$24.10", Icon: Car },
  { name: "Netflix Subscription", kind: "Entertainment", when: "Oct 10", amount: "-$19.99", Icon: Tv },
];

export function RecentTransactions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
        <CardDescription>Your latest account activity.</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ItemGroup>
          {TX.map(({ name, kind, when, amount, Icon }) => (
            // Full-bleed rows, as the other card-level Item lists do: the menu
            // button needs the width the doubled inset would have taken.
            <Item key={name} className="px-0">
              <ItemMedia variant="icon">
                <Icon size={18} strokeWidth={1.75} />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{name}</ItemTitle>
                <ItemDescription>{kind}</ItemDescription>
                {/* Wraps instead of truncating: at a 230px column the date and
                    the amount cannot share one line. */}
                <div className="flex flex-wrap items-baseline justify-between gap-x-2 text-xs">
                  <span className="text-muted-foreground">{when}</span>
                  <span
                    className={`tabular-nums ${amount.startsWith("+") ? "text-chart-2 font-medium" : "text-muted-foreground"}`}
                  >
                    {amount}
                  </span>
                </div>
              </ItemContent>
              <ItemActions>
                <Button variant="ghost" size="icon-sm" aria-label={`More options for ${name}`}>
                  <MoreHorizontal />
                </Button>
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </CardContent>
    </Card>
  );
}
