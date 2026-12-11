import { Flame, Headphones, Keyboard, Mouse } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

const MORE = [
  { name: "Mechanical Keyboard 75%", price: "$149.00", icon: Keyboard },
  { name: "Wireless Mouse", price: "$59.00", icon: Mouse },
  { name: "Studio Headphones", price: "$199.00", icon: Headphones },
];

export default function ProductListSection9() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <Card className="mb-5 overflow-hidden md:grid md:grid-cols-[1fr_1fr] md:items-center">
          <div className="grid aspect-video place-items-center bg-muted/40">
            <Flame size={32} className="text-muted-foreground" />
          </div>
          <div className="space-y-2 p-4">
            <Badge>Featured</Badge>
            <p className="text-lg font-semibold">Ember Desk Heater</p>
            <p className="text-sm text-muted-foreground">
              Quiet ceramic heating for small desks and home offices.
            </p>
            <div className="flex items-center justify-between pt-1">
              <span className="font-medium">$84.00</span>
              <Button size="sm">Add to cart</Button>
            </div>
          </div>
        </Card>
        <div className="grid gap-4 sm:grid-cols-3">
          {MORE.map((p) => (
            <Card key={p.name}>
              <CardContent className="grid aspect-square place-items-center bg-muted/40">
                <p.icon size={24} className="text-muted-foreground" />
              </CardContent>
              <CardFooter className="justify-between border-t-0 bg-transparent p-3 pt-2">
                <span className="text-sm">{p.name}</span>
                <span className="text-sm text-muted-foreground">{p.price}</span>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
