import { BarChart3, Gauge } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const BARS = ["h-[40%]", "h-[65%]", "h-[50%]", "h-[80%]", "h-[60%]", "h-[95%]"];

export default function BentoGrid3() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-3">
        <Card className="sm:col-span-2">
          <CardContent>
            <div className="flex items-center gap-2">
              <BarChart3 size={16} strokeWidth={1.75} className="text-primary" />
              <p className="text-sm font-medium">Token adoption this quarter</p>
            </div>
            <div className="mt-4 flex h-24 items-end gap-2">
              {BARS.map((heightClass, i) => (
                <div key={i} className={`bg-primary/70 flex-1 rounded-t-sm ${heightClass}`} />
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex h-full flex-col justify-center gap-1">
            <Gauge size={18} strokeWidth={1.75} className="text-primary" />
            <p className="text-2xl font-semibold tracking-tight">98%</p>
            <p className="text-muted-foreground text-sm">tokens with dark values</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
