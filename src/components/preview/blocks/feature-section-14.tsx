import { ArrowUpRight, Boxes, Gauge, GitBranch, Lock, Palette } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const FEATURES = [
  { icon: Boxes, title: "Component registry" },
  { icon: Palette, title: "Token editor" },
  { icon: GitBranch, title: "Version history" },
  { icon: Gauge, title: "Contrast linting" },
  { icon: Lock, title: "Role-based access" },
];

export default function FeatureSection14() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Every surface, one click away</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">
        {FEATURES.map(({ icon: Icon, title }) => (
          <Card key={title} className="group cursor-pointer transition-colors hover:bg-muted/50">
            <CardContent className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Icon size={18} strokeWidth={1.75} className="text-muted-foreground group-hover:text-foreground" />
                <span className="text-sm font-medium">{title}</span>
              </div>
              <ArrowUpRight size={16} className="text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
