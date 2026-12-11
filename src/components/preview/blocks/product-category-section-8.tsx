import { Armchair, Lamp, Speaker, Watch } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

const PILLS = ["All", "Lighting", "Audio", "Furniture", "Watches"];
const ITEMS = [
  { name: "Arc Floor Lamp", price: "$210.00", icon: Lamp },
  { name: "Orbit Speaker", price: "$149.00", icon: Speaker },
  { name: "Lodge Armchair", price: "$640.00", icon: Armchair },
  { name: "Field Watch", price: "$320.00", icon: Watch },
];

export default function ProductCategorySection8() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap gap-2 border-b pb-4">
          {PILLS.map((p, i) => (
            <Badge key={p} variant={i === 0 ? "default" : "secondary"} className="rounded-full">
              {p}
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
