import { Layers, MousePointerClick, Palette } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Feature3() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-muted-foreground text-sm font-medium">Why teams switch</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">
          Built for the whole system, not one screen
        </h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-3 sm:[&>*:first-child]:col-span-2 sm:[&>*:first-child]:row-span-2">
        <Card>
          <CardContent className="flex h-full flex-col justify-between gap-4">
            <div className="bg-primary/10 text-primary grid size-9 place-items-center rounded-lg">
              <Palette size={18} strokeWidth={1.75} />
            </div>
            <div>
              <h3 className="font-medium">Live token editing</h3>
              <p className="text-muted-foreground mt-1 text-sm">
                Adjust color, radius, shadow and spacing once. Every component and block updates
                in place, light and dark both.
              </p>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {["bg-primary", "bg-secondary", "bg-muted", "bg-accent"].map((c) => (
                <div key={c} className={`h-10 rounded-md border ${c}`} />
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="space-y-2">
            <div className="bg-muted text-foreground grid size-9 place-items-center rounded-lg">
              <Layers size={18} strokeWidth={1.75} />
            </div>
            <h3 className="font-medium">62 components</h3>
            <p className="text-muted-foreground text-sm">Wired to your tokens out of the box.</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="space-y-2">
            <div className="bg-muted text-foreground grid size-9 place-items-center rounded-lg">
              <MousePointerClick size={18} strokeWidth={1.75} />
            </div>
            <h3 className="font-medium">No-code tuning</h3>
            <p className="text-muted-foreground text-sm">Designers adjust tokens without a PR.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
