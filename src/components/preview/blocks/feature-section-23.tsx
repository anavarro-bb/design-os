import { TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function FeatureSection23() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-4xl">
        <Card>
          <CardContent className="grid gap-8 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="text-muted-foreground text-sm font-medium">Adoption</p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-balance">
                Teams ship 2.4x faster after migrating to the registry
              </h2>
              <p className="text-muted-foreground mt-2 text-sm">
                Measured across 180 teams in the six months after their first registry install,
                comparing pull requests that touch shared UI.
              </p>
            </div>
            <div className="flex items-center gap-2 sm:flex-col sm:items-end sm:border-l sm:pl-8">
              <TrendingUp size={20} className="text-primary" />
              <span className="text-4xl font-semibold tracking-tight">2.4x</span>
              <span className="text-muted-foreground text-xs">faster shipping</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
