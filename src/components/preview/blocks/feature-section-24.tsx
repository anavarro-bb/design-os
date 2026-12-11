import { ArrowRight, Boxes, Gauge, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const FEATURES = [
  { icon: Palette, title: "Token editor", body: "Live-tune color, radius and spacing." },
  { icon: Boxes, title: "62 components", body: "Every primitive, wired and accessible." },
  { icon: Gauge, title: "Contrast linting", body: "Catch failing pairs before export." },
];

export default function FeatureSection24() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Ready when you are</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, body }) => (
          <Card key={title}>
            <CardContent className="space-y-2">
              <Icon size={18} strokeWidth={1.75} className="text-primary" />
              <h3 className="font-medium">{title}</h3>
              <p className="text-muted-foreground text-sm">{body}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mx-auto mt-8 flex max-w-5xl items-center justify-between rounded-lg border px-6 py-4">
        <p className="text-sm font-medium">Install the registry in your next project.</p>
        <Button size="sm">
          Get started
          <ArrowRight size={14} data-icon="inline-end" />
        </Button>
      </div>
    </div>
  );
}
