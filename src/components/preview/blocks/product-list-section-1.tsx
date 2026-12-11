import { Lamp, Package, Speaker, Watch } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

const PRODUCTS = [
  { name: "Arc Floor Lamp", price: "$210.00", icon: Lamp, badge: "New" },
  { name: "Orbit Speaker", price: "$149.00", icon: Speaker },
  { name: "Field Watch", price: "$320.00", icon: Watch },
  { name: "Carry Crate", price: "$58.00", icon: Package },
];

export default function ProductListSection1() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PRODUCTS.map((p) => (
          <Card key={p.name}>
            <CardContent className="grid aspect-square place-items-center bg-muted/40">
              <p.icon size={28} className="text-muted-foreground" />
            </CardContent>
            <CardFooter className="flex-col items-start gap-1 border-t-0 bg-transparent p-4 pt-3">
              <div className="flex w-full items-center justify-between">
                <p className="text-sm font-medium">{p.name}</p>
                {p.badge && <Badge>{p.badge}</Badge>}
              </div>
              <div className="flex w-full items-center justify-between">
                <span className="text-sm text-muted-foreground">{p.price}</span>
                <Button size="xs" variant="outline">
                  Add
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
