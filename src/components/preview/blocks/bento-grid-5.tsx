import { Palette, Rocket, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function BentoGrid5() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
        <Card className="sm:row-span-2">
          <CardContent className="flex h-full flex-col justify-between gap-8 py-8">
            <Palette size={24} strokeWidth={1.75} className="text-primary" />
            <div>
              <h3 className="text-xl font-semibold tracking-tight">The editor is the source of truth</h3>
              <p className="text-muted-foreground mt-2 text-sm text-pretty">
                Every token change propagates to docs, app and registry at once, no rebuild step.
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3">
            <Rocket size={18} strokeWidth={1.75} className="text-primary" />
            <p className="text-sm">Export in under a minute</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3">
            <ShieldCheck size={18} strokeWidth={1.75} className="text-primary" />
            <p className="text-sm">Contrast-checked by default</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
