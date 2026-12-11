import { ChartLine, CircleQuestionMark, CreditCard, House, Receipt, Settings, Target, Wallet } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const GROUPS = [
  {
    label: "Overview",
    items: [
      { name: "Dashboard", Icon: House },
      { name: "Transactions", Icon: Receipt },
      { name: "Investments", Icon: ChartLine },
      { name: "Accounts", Icon: Wallet },
      { name: "Spending", Icon: CreditCard },
    ],
  },
  { label: "Planning", items: [{ name: "Goals", Icon: Target }] },
  {
    label: "Support",
    items: [
      { name: "Help Center", Icon: CircleQuestionMark },
      { name: "Settings", Icon: Settings },
    ],
  },
];

export function NavSpecimen() {
  return (
    <Card>
      <CardContent className="pt-6">
        <nav className="space-y-4 text-sm">
          {GROUPS.map((group) => (
            <div key={group.label} className="space-y-1">
              <p className="text-muted-foreground px-2 text-xs">{group.label}</p>
              {group.items.map(({ name, Icon }, i) => (
                <span
                  key={name}
                  className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${
                    group.label === "Overview" && i === 0 ? "bg-accent text-accent-foreground" : ""
                  }`}
                >
                  <Icon size={16} strokeWidth={1.75} />
                  {name}
                </span>
              ))}
            </div>
          ))}
        </nav>
      </CardContent>
    </Card>
  );
}
