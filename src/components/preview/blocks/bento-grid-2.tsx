import { Component, GitBranch, Package, Palette, Settings2, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const TILES = [
  { icon: Palette, label: "Tokens" },
  { icon: Component, label: "Components" },
  { icon: Package, label: "Registry" },
  { icon: GitBranch, label: "Versioning" },
  { icon: Settings2, label: "Config" },
  { icon: Zap, label: "Instant preview" },
];

export default function BentoGrid2() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3">
        {TILES.map(({ icon: Icon, label }) => (
          <Card key={label}>
            <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
              <div className="bg-primary/10 text-primary grid size-10 place-items-center rounded-lg">
                <Icon size={18} strokeWidth={1.75} />
              </div>
              <p className="text-sm font-medium">{label}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
