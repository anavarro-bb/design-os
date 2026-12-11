import { Lamp, Package, Speaker, Watch } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

const SUBCATEGORIES = ["All", "Lighting", "Audio", "Accessories", "Watches"];
const ITEMS = [
  { name: "Arc Floor Lamp", price: "$210.00", icon: Lamp, badge: "New" },
  { name: "Orbit Speaker", price: "$149.00", icon: Speaker },
  { name: "Field Watch", price: "$320.00", icon: Watch },
  { name: "Carry Crate", price: "$58.00", icon: Package },
];

export default function ProductCategorySection2() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-semibold tracking-tight">Home &amp; Living</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {SUBCATEGORIES.map((s, i) => (
            <Badge key={s} variant={i === 0 ? "default" : "outline"}>
              {s}
            </Badge>
          ))}
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((p) => (
            <Card key={p.name}>
              <CardContent className="grid aspect-square place-items-center bg-muted/40">
                <p.icon size={28} strokeWidth={1.75} className="text-muted-foreground" />
              </CardContent>
              <CardFooter className="flex-col items-start gap-1 border-t-0 bg-transparent p-4 pt-3">
                <div className="flex w-full items-center justify-between">
                  <p className="text-sm font-medium">{p.name}</p>
                  {p.badge && <Badge>{p.badge}</Badge>}
                </div>
                <span className="text-muted-foreground text-sm">{p.price}</span>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
