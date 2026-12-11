import { Package, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const ITEMS = [
  { name: "Porcelain Pour-Over Set", price: "$42.00" },
  { name: "Single-Origin Beans 340g", price: "$18.00" },
];

export default function ShoppingCart2() {
  return (
    <div className="flex justify-end px-6 py-10">
      <Card className="w-full max-w-xs ring-1 ring-foreground/10">
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Cart · 2 items</CardTitle>
          <Button variant="ghost" size="icon-xs" aria-label="Close cart">
            <X size={14} />
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {ITEMS.map((item) => (
            <div key={item.name} className="flex items-center gap-2.5">
              <div className="grid size-9 shrink-0 place-items-center rounded-md bg-muted">
                <Package size={14} className="text-muted-foreground" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm">{item.name}</p>
                <p className="text-xs text-muted-foreground">Qty 1</p>
              </div>
              <span className="text-sm font-medium">{item.price}</span>
            </div>
          ))}
          <Separator />
          <div className="flex items-center justify-between text-sm font-medium">
            <span>Subtotal</span>
            <span>$60.00</span>
          </div>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button className="w-full">Go to checkout</Button>
          <Button variant="ghost" className="w-full">
            View cart
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
