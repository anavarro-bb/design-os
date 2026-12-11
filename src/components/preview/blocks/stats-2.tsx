import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const STATS = [
  { label: "Components adopted", value: 48, total: 62 },
  { label: "Tokens overridden", value: 19, total: 40 },
  { label: "Lint rules passing", value: 27, total: 30 },
];

export default function Stats2() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight">System health</h2>
          <Badge>Live</Badge>
        </div>
        <Card>
          <CardContent className="space-y-5">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span>{s.label}</span>
                  <span className="text-muted-foreground">
                    {s.value}/{s.total}
                  </span>
                </div>
                <Progress value={(s.value / s.total) * 100} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
