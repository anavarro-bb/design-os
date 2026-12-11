import { Lamp, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { Separator } from "@/components/ui/separator";

const ITEMS = [
  { name: "Arc Floor Lamp", price: "$210.00", qty: 1 },
  { name: "Linen Lampshade", price: "$34.00", qty: 1 },
];

export default function ShoppingCart4() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-md">
        <CardHeader>
          <CardTitle>Cart</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {ITEMS.map((item) => (
            <div key={item.name} className="flex items-center gap-2.5">
              <div className="grid size-9 shrink-0 place-items-center rounded-md bg-muted">
                <Lamp size={14} className="text-muted-foreground" />
              </div>
              <div className="flex-1">
                <p className="text-sm">{item.name}</p>
                <p className="text-xs text-muted-foreground">Qty {item.qty}</p>
              </div>
              <span className="text-sm font-medium">{item.price}</span>
            </div>
          ))}
          <InputGroup>
            <InputGroupAddon>
              <Tag size={14} />
            </InputGroupAddon>
            <InputGroupInput placeholder="Promo code" />
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="sm" variant="outline">
                Apply
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Promo WELCOME10</span>
            <Badge variant="secondary">−$24.40</Badge>
          </div>
          <Separator />
          <div className="flex items-center justify-between text-sm font-medium">
            <span>Total</span>
            <span>$219.60</span>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full">Checkout</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
