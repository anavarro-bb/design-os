import { Layers, Palette, Rocket, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function BentoGrid1() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="sm:col-span-2 sm:row-span-2">
          <CardContent className="flex h-full flex-col justify-between gap-6">
            <Palette size={22} strokeWidth={1.75} className="text-primary" />
            <div>
              <h3 className="font-medium">Token editor</h3>
              <p className="text-muted-foreground mt-1 text-sm text-pretty">
                Adjust color, radius and spacing with live preview across every component.
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <Layers size={18} strokeWidth={1.75} className="text-primary" />
            <h3 className="mt-2 text-sm font-medium">62 components</h3>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <Rocket size={18} strokeWidth={1.75} className="text-primary" />
            <h3 className="mt-2 text-sm font-medium">One-click export</h3>
          </CardContent>
        </Card>
        <Card className="sm:col-span-3">
          <CardContent className="flex items-center gap-3">
            <ShieldCheck size={18} strokeWidth={1.75} className="text-primary" />
            <p className="text-sm">Lint tokens and contrast before shipping to production.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
