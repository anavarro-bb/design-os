import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const TARGETS = [
  { label: "Retirement", amount: "$420,000", achieved: 65, saved: "$273,000" },
  { label: "Real estate", amount: "$85,000", achieved: 32, saved: "$27,200" },
];

export function SavingsTargets() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Savings Targets</CardTitle>
        <CardDescription>Active milestones for 2024</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm">
            New Goal
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-6">
        {TARGETS.map((t) => (
          <div key={t.label} className="space-y-2">
            <p className="text-muted-foreground text-xs uppercase">{t.label}</p>
            <p className="text-3xl font-semibold">{t.amount}</p>
            <Progress value={t.achieved} />
            <div className="flex items-baseline justify-between gap-2 text-xs">
              <span className="text-muted-foreground min-w-0 truncate">{t.achieved}% achieved</span>
              <span className="shrink-0 font-medium tabular-nums">{t.saved}</span>
            </div>
          </div>
        ))}
        <p className="text-muted-foreground text-sm">You have not met your targets.</p>
      </CardContent>
    </Card>
  );
}
