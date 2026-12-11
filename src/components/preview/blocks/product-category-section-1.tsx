import { Lamp, Package, Speaker, Watch } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

const ITEMS = [
  { name: "Arc Floor Lamp", price: "$210.00", icon: Lamp },
  { name: "Orbit Speaker", price: "$149.00", icon: Speaker },
  { name: "Field Watch", price: "$320.00", icon: Watch },
  { name: "Carry Crate", price: "$58.00", icon: Package },
];

export default function ProductCategorySection1() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <AspectRatio ratio={16 / 5} className="overflow-hidden rounded-xl bg-muted">
          <div className="flex h-full items-center justify-between px-8">
            <div>
              <p className="text-muted-foreground text-sm font-medium">Home &amp; Living</p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight">Furnish the whole room</h2>
            </div>
            <Button>Shop collection</Button>
          </div>
        </AspectRatio>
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
