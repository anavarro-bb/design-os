import { LayoutGrid, Palette, Rocket, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const FEATURES = [
  { icon: Palette, title: "Token-driven theming", body: "Every surface reads from the same color, radius and spacing tokens." },
  { icon: LayoutGrid, title: "62 components", body: "Accordion to tooltip, all wired to your system out of the box." },
  { icon: Rocket, title: "Registry export", body: "Ship your system as an installable shadcn registry in one click." },
  { icon: ShieldCheck, title: "Lint before ship", body: "Catch contrast and token violations before they reach production." },
];

export default function Feature1() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-muted-foreground text-sm font-medium">Feature</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">Everything a design system needs</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2">
        {FEATURES.map(({ icon: Icon, title, body }) => (
          <Card key={title}>
            <CardContent className="space-y-2">
              <div className="bg-primary/10 text-primary grid size-9 place-items-center rounded-lg">
                <Icon size={18} strokeWidth={1.75} />
              </div>
              <h3 className="font-medium">{title}</h3>
              <p className="text-muted-foreground text-sm">{body}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
