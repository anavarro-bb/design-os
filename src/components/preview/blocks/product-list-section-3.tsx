import { Shirt } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";

const FILTERS = [
  { group: "Category", options: ["Outerwear", "Knitwear", "Footwear"] },
  { group: "Size", options: ["S", "M", "L", "XL"] },
];

const PRODUCTS = [
  { name: "Wool Overcoat", price: "$298.00" },
  { name: "Cable Knit Sweater", price: "$120.00" },
  { name: "Suede Chelsea Boots", price: "$215.00" },
];

export default function ProductListSection3() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-[180px_1fr]">
        <div className="space-y-5">
          {FILTERS.map((group) => (
            <div key={group.group}>
              <p className="mb-2 text-sm font-medium">{group.group}</p>
              <div className="space-y-2">
                {group.options.map((opt) => (
                  <Field key={opt} orientation="horizontal">
                    <Checkbox id={`plf-${opt}`} defaultChecked={opt === "Outerwear"} />
                    <FieldLabel htmlFor={`plf-${opt}`}>{opt}</FieldLabel>
                  </Field>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {PRODUCTS.map((p) => (
            <Card key={p.name}>
              <CardContent className="grid aspect-[4/3] place-items-center bg-muted/40">
                <Shirt size={26} className="text-muted-foreground" />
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
