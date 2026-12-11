import { Backpack } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

const PRODUCTS = [
  { name: "Trailhead Daypack 22L", price: "$96.00" },
  { name: "Summit Duffel 40L", price: "$134.00" },
  { name: "Commuter Tote", price: "$72.00" },
];

export default function ProductListSection4() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">24 products</p>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Sort by</span>
            <NativeSelect defaultValue="popular" size="sm">
              <NativeSelectOption value="popular">Most popular</NativeSelectOption>
              <NativeSelectOption value="price-asc">Price: low to high</NativeSelectOption>
              <NativeSelectOption value="price-desc">Price: high to low</NativeSelectOption>
            </NativeSelect>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {PRODUCTS.map((p) => (
            <Card key={p.name}>
              <CardContent className="grid aspect-square place-items-center bg-muted/40">
                <Backpack size={26} className="text-muted-foreground" />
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
