import { Lamp, Package, Speaker, Watch } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const SUBCATEGORIES = [
  { name: "Lighting", count: 24 },
  { name: "Audio", count: 18 },
  { name: "Watches", count: 9 },
  { name: "Accessories", count: 31 },
];
const ITEMS = [
  { name: "Arc Floor Lamp", price: "$210.00", icon: Lamp },
  { name: "Orbit Speaker", price: "$149.00", icon: Speaker },
  { name: "Field Watch", price: "$320.00", icon: Watch },
  { name: "Carry Crate", price: "$58.00", icon: Package },
];

export default function ProductCategorySection4() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[220px_1fr]">
        <aside>
          <h3 className="text-sm font-medium">Home &amp; Living</h3>
          <Separator className="my-3" />
          <ul className="space-y-2.5 text-sm">
            {SUBCATEGORIES.map((s, i) => (
              <li key={s.name} className={`flex items-center justify-between ${i === 0 ? "font-medium" : "text-muted-foreground"}`}>
                {s.name}
                <span className="text-xs">{s.count}</span>
              </li>
            ))}
          </ul>
        </aside>
        <div className="grid gap-5 sm:grid-cols-2">
          {ITEMS.map((p) => (
            <Card key={p.name}>
              <CardContent className="grid aspect-square place-items-center bg-muted/40">
                <p.icon size={28} strokeWidth={1.75} className="text-muted-foreground" />
              </CardContent>
              <CardFooter className="flex-col items-start gap-1 border-t-0 bg-transparent p-4 pt-3">
                <p className="text-sm font-medium">{p.name}</p>
                <span className="text-muted-foreground text-sm">{p.price}</span>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
