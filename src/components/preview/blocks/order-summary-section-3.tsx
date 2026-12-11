import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const ITEMS = [
  { name: "Canvas Weekender Bag", qty: 1, price: "$118.00" },
  { name: "Leather Luggage Tag", qty: 2, price: "$18.00" },
  { name: "Travel Toiletry Pouch", qty: 1, price: "$34.00" },
];

export default function OrderSummarySection3() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-sm">
        <CardHeader>
          <CardTitle>Order summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {ITEMS.map((item) => (
            <div key={item.name} className="flex items-start justify-between text-sm">
              <div>
                <p>{item.name}</p>
                <p className="text-xs text-muted-foreground">Qty {item.qty}</p>
              </div>
              <span>{item.price}</span>
            </div>
          ))}
          <Separator />
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span>$188.00</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Shipping</span>
            <span>$9.00</span>
          </div>
          <div className="flex items-center justify-between text-base font-semibold">
            <span>Total</span>
            <span>$197.00</span>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full">Place order</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
