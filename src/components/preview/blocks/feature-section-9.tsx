import { Database, Palette, ShieldCheck } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const PANELS = [
  { value: "tokens", label: "Tokens", icon: Palette, body: "Define color, radius and spacing once and reuse them everywhere.", preview: "Token panel" },
  { value: "data", label: "Data binding", icon: Database, body: "Wire components to live data without leaving the editor.", preview: "Data panel" },
  { value: "audit", label: "Audit", icon: ShieldCheck, body: "Every export is checked for contrast and unused tokens first.", preview: "Audit panel" },
];

export default function FeatureSection9() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">One editor, three disciplines</h2>
      </div>
      <Tabs defaultValue="tokens" className="mx-auto mt-10 max-w-4xl">
        <TabsList variant="line" className="mx-auto">
          {PANELS.map((p) => (
            <TabsTrigger key={p.value} value={p.value}>
              <p.icon size={14} strokeWidth={1.75} />
              {p.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {PANELS.map(({ value, body, preview }) => (
          <TabsContent key={value} value={value} className="mt-6 grid items-center gap-8 sm:grid-cols-2">
            <AspectRatio ratio={16 / 10} className="bg-muted text-muted-foreground flex items-center justify-center rounded-lg border">
              <span className="text-xs">{preview}</span>
            </AspectRatio>
            <p className="text-muted-foreground text-sm">{body}</p>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
