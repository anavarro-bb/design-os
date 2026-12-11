import { Palette, Rocket, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const PANELS = [
  { value: "theme", label: "Theming", icon: Palette, body: "Color, radius and shadow tokens drive every component and block at once." },
  { value: "ship", label: "Shipping", icon: Rocket, body: "Export the system as an installable shadcn registry in one click." },
  { value: "lint", label: "Linting", icon: ShieldCheck, body: "Contrast and token violations are caught before they reach production." },
];

export default function Feature5() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">See it from every angle</h2>
      </div>
      <Tabs defaultValue="theme" className="mx-auto mt-8 max-w-2xl">
        <TabsList className="mx-auto">
          {PANELS.map((p) => (
            <TabsTrigger key={p.value} value={p.value}>
              {p.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {PANELS.map(({ value, icon: Icon, body }) => (
          <TabsContent key={value} value={value} className="mt-4">
            <Card>
              <CardContent className="flex items-start gap-3">
                <div className="bg-primary/10 text-primary grid size-9 shrink-0 place-items-center rounded-lg">
                  <Icon size={18} strokeWidth={1.75} />
                </div>
                <p className="text-muted-foreground text-sm">{body}</p>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
