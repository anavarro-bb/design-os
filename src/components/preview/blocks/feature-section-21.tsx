import { Palette, Rocket, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const FEATURES = [
  { icon: Palette, title: "Token editor", body: "Live-edit color, radius and spacing across the system.", badge: "Core" },
  { icon: Rocket, title: "Registry export", body: "Publish a versioned registry any project can install.", badge: "Core" },
  { icon: ShieldCheck, title: "Contrast linting", body: "Catch failing color pairs before they ship.", badge: "New" },
];

export default function FeatureSection21() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">What&apos;s included</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, body, badge }) => (
          <Card key={title}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <Icon size={18} strokeWidth={1.75} className="text-primary" />
                <Badge variant={badge === "New" ? "default" : "secondary"}>{badge}</Badge>
              </div>
              <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">{body}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
