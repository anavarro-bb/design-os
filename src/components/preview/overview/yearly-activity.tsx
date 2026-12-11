import { Badge } from "@/components/ui/badge";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const MONTHS = [
  { label: "J", value: 34 },
  { label: "F", value: 52 },
  { label: "M", value: 41 },
  { label: "A", value: 68 },
  { label: "M", value: 57 },
  { label: "J", value: 83 },
  { label: "J", value: 46 },
  { label: "A", value: 71 },
  { label: "S", value: 38 },
  { label: "O", value: 62 },
  { label: "N", value: 49 },
  { label: "D", value: 76 },
];

/** A twelve-month bar strip compact enough for a narrow column. */
export function YearlyActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="whitespace-nowrap">Yearly Activity</CardTitle>
        <CardAction>
          <Badge variant="secondary" className="px-1.5 text-[11px]">+US$0.25 Daily Cash</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex h-24 items-end gap-1">
          {MONTHS.map((m, i) => (
            <div key={`${m.label}-${i}`} className="flex h-full flex-1 flex-col items-center gap-1.5">
              <div className="flex w-full flex-1 items-end">
                <div
                  className="bg-muted-foreground/70 w-full rounded-t-sm"
                  style={{ height: `${m.value}%` }}
                />
              </div>
              <span className="text-muted-foreground text-xs">{m.label}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
