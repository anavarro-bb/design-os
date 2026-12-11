import { ArrowDown, ArrowUp, Blocks, Download, Palette, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const TILES = [
  { label: "Components", value: "128", delta: "+6", up: true, icon: Blocks },
  { label: "Tokens", value: "342", delta: "+12", up: true, icon: Palette },
  { label: "Installs", value: "4,820", delta: "-3%", up: false, icon: Download },
  { label: "Editors", value: "9", delta: "+1", up: true, icon: Users },
];

export default function View5() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto grid max-w-2xl grid-cols-2 gap-3 md:grid-cols-4">
        {TILES.map((t) => (
          <Card key={t.label}>
            <CardContent className="space-y-2">
              <div className="flex items-center justify-between">
                <t.icon size={16} strokeWidth={1.75} className="text-muted-foreground" />
                <span className={`flex items-center text-xs font-medium ${t.up ? "text-primary" : "text-destructive"}`}>
                  {t.up ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                  {t.delta}
                </span>
              </div>
              <p className="text-xl font-semibold tracking-tight">{t.value}</p>
              <p className="text-muted-foreground text-xs">{t.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
