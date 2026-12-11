import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle,
} from "@/components/ui/item";
import { Separator } from "@/components/ui/separator";

const ITEMS = [
  { name: "Ridgeline Hiking Boots", variant: "Size 10 · Slate", price: "$148.00", qty: 1 },
  { name: "Merino Wool Socks (2-pack)", variant: "Charcoal", price: "$22.00", qty: 2 },
  { name: "Trailhead Daypack 22L", variant: "Moss Green", price: "$96.00", qty: 1 },
];

export default function ShoppingCart1() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-xl">
        <h2 className="mb-4 text-lg font-semibold tracking-tight">Your cart</h2>
        <ItemGroup>
          {ITEMS.map((item) => (
            <Item key={item.name} variant="outline">
              <ItemMedia variant="image" className="bg-muted">
                <ShoppingBag size={16} className="text-muted-foreground" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{item.name}</ItemTitle>
                <ItemDescription>{item.variant}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <div className="flex items-center rounded-lg border border-border">
                  <Button variant="ghost" size="icon-xs" aria-label="Decrease quantity">
                    <Minus size={12} />
                  </Button>
                  <span className="w-5 text-center text-sm">{item.qty}</span>
                  <Button variant="ghost" size="icon-xs" aria-label="Increase quantity">
                    <Plus size={12} />
                  </Button>
                </div>
                <span className="w-16 text-right text-sm font-medium">{item.price}</span>
                <Button variant="ghost" size="icon-xs" aria-label="Remove item">
                  <X size={14} />
                </Button>
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
        <Separator className="my-4" />
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Subtotal</p>
            <p className="text-lg font-semibold">$288.00</p>
          </div>
          <Button size="lg">Checkout</Button>
        </div>
      </div>
    </div>
  );
}
