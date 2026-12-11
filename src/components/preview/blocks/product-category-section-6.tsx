import { ArrowUpRight, Lamp, Speaker, Watch } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const STATS = [
  { label: "New arrivals", value: "128" },
  { label: "Brands", value: "42" },
  { label: "Avg. rating", value: "4.8" },
];
const ITEMS = [
  { name: "Arc Floor Lamp", icon: Lamp },
  { name: "Orbit Speaker", icon: Speaker },
  { name: "Field Watch", icon: Watch },
];

export default function ProductCategorySection6() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-3">
          {STATS.map((s) => (
            <div key={s.label} className="bg-card p-5">
              <p className="text-muted-foreground text-sm">{s.label}</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight">{s.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {ITEMS.map((p) => (
            <AspectRatio key={p.name} ratio={1} className="group overflow-hidden rounded-xl bg-muted/40">
              <div className="flex h-full flex-col items-center justify-center gap-2">
                <p.icon size={28} strokeWidth={1.75} className="text-muted-foreground" />
                <p className="flex items-center gap-1 text-sm font-medium">
                  {p.name} <ArrowUpRight size={13} strokeWidth={1.75} className="text-muted-foreground" />
                </p>
              </div>
            </AspectRatio>
          ))}
        </div>
      </div>
    </div>
  );
}
