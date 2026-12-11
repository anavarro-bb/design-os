import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const MONTHS = [
  { label: "Dec", value: 48 },
  { label: "Jan", value: 62 },
  { label: "Feb", value: 56 },
  { label: "Mar", value: 78 },
  { label: "Apr", value: 51 },
  { label: "May", value: 84 },
];

export function ContributionHistory() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Contribution History</CardTitle>
        <CardDescription>Last 6 months of activity</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex h-28 items-end gap-3">
          {MONTHS.map((m) => (
            <div key={m.label} className="flex h-full flex-1 flex-col items-center gap-2">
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
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border p-3">
            <p className="text-muted-foreground text-xs uppercase">Upcoming</p>
            <p className="mt-1 font-medium">May 25, 2024</p>
            <p className="text-muted-foreground text-xs">$1,000 scheduled</p>
          </div>
          <div className="rounded-lg border p-3">
            <p className="text-muted-foreground text-xs uppercase">Auto-save plan</p>
            <p className="mt-1 font-medium">Accelerated</p>
            <p className="text-muted-foreground text-xs">Recurring weekly</p>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">View Full Report</Button>
      </CardFooter>
    </Card>
  );
}
