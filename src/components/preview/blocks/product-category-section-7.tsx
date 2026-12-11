import { Speaker, Watch } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const ITEMS = [
  { name: "Orbit Speaker", price: "$149.00", icon: Speaker },
  { name: "Field Watch", price: "$320.00", icon: Watch },
];

export default function ProductCategorySection7() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="rounded-xl border bg-card p-6 ring-1 ring-foreground/10">
          <Badge>Editor&apos;s pick</Badge>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight">Arc Floor Lamp</h2>
          <p className="text-muted-foreground mt-2 max-w-sm text-sm">
            Warm-dimming oak and brushed steel, designed for reading corners.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-lg font-semibold">$210.00</span>
            <Button size="sm">Add to cart</Button>
          </div>
        </div>
        <div className="grid gap-4">
          {ITEMS.map((p) => (
            <AspectRatio key={p.name} ratio={16 / 7} className="overflow-hidden rounded-xl bg-muted/40">
              <div className="flex h-full items-center justify-between px-5">
                <div className="flex items-center gap-3">
                  <p.icon size={22} strokeWidth={1.75} className="text-muted-foreground" />
                  <p className="text-sm font-medium">{p.name}</p>
                </div>
                <span className="text-muted-foreground text-sm">{p.price}</span>
              </div>
            </AspectRatio>
          ))}
        </div>
      </div>
    </div>
  );
}
