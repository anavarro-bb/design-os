import { Clock, Coins, Layers, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const STATS = [
  { icon: Coins, label: "Tokens used", value: "48,210" },
  { icon: Zap, label: "Cost", value: "$0.34" },
  { icon: Clock, label: "Duration", value: "12.4s" },
  { icon: Layers, label: "Steps", value: "7" },
];

export default function Agent3() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-2xl">
        <CardContent className="p-0">
          <div className="flex items-center justify-between px-5 py-4">
            <div>
              <p className="text-sm font-medium">Export registry · run summary</p>
              <p className="text-muted-foreground text-xs">Finished 2 minutes ago</p>
            </div>
          </div>
          <Separator />
          <div className="grid grid-cols-2 divide-x sm:grid-cols-4 sm:divide-x">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1.5 px-5 py-4">
                <stat.icon size={16} strokeWidth={1.75} className="text-muted-foreground" />
                <p className="text-lg font-semibold tabular-nums">{stat.value}</p>
                <p className="text-muted-foreground text-xs">{stat.label}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
