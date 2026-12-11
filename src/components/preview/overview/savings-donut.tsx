import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const ROWS = [
  ["Projected Finish", "October 2024"],
  ["Monthly Average", "$1,250"],
  ["Top Contributor", "Auto-Transfer"],
] as const;

const PERCENT = 80;

/** Radial progress specimen: one ring, its centre carrying the figure. */
export function SavingsDonut() {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;

  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="flex justify-center py-2">
          <div className="relative size-36">
            <svg viewBox="0 0 128 128" className="size-full -rotate-90">
              <circle cx="64" cy="64" r={radius} fill="none" strokeWidth="12" className="stroke-muted" />
              <circle
                cx="64"
                cy="64"
                r={radius}
                fill="none"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={`${(circumference * PERCENT) / 100} ${circumference}`}
                className="stroke-foreground"
              />
            </svg>
            <div className="absolute inset-0 grid place-items-center text-center">
              <div>
                <p className="text-2xl font-semibold">$24,000</p>
                <p className="text-muted-foreground text-xs">{PERCENT}% of $30,000</p>
              </div>
            </div>
          </div>
        </div>
        <Separator />
        <div className="space-y-3">
          {ROWS.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-2 text-sm">
              <span className="min-w-0 truncate text-muted-foreground">{label}</span>
              <span className="shrink-0 font-medium">{value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
