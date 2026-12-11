import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";

const HOURS = [
  { label: "6a", value: 24 },
  { label: "8a", value: 33 },
  { label: "10a", value: 41 },
  { label: "12p", value: 52 },
  { label: "2p", value: 58 },
  { label: "4p", value: 71 },
  { label: "6p", value: 86 },
  { label: "8p", value: 96 },
];

const BATTERY = 85;

export function PowerUsage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Power Usage</CardTitle>
        <CardDescription>Whole Home</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex h-24 items-end gap-1">
          {HOURS.map((h) => (
            <div key={h.label} className="flex h-full flex-1 flex-col items-center gap-1.5">
              <div className="flex w-full flex-1 items-end">
                <div
                  className="bg-muted-foreground/70 w-full rounded-t-sm"
                  style={{ height: `${h.value}%` }}
                />
              </div>
              <span className="text-muted-foreground text-[0.65rem]">{h.label}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-muted-foreground text-xs">Currently Using</p>
            <p className="mt-0.5 font-semibold">3.4 kW</p>
          </div>
          <div>
            <p className="text-muted-foreground text-xs">Solar Gen</p>
            <p className="text-chart-2 mt-0.5 font-medium">+1.2 kW</p>
          </div>
        </div>
        <Progress value={BATTERY}>
          <div className="mb-1.5 flex w-full items-center">
            <ProgressLabel className="text-muted-foreground text-xs font-normal">
              Battery Level
            </ProgressLabel>
            <ProgressValue className="text-xs" />
          </div>
        </Progress>
      </CardContent>
    </Card>
  );
}
