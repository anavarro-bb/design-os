import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const PLANS = [
  { name: "Starter", price: "$0", features: ["1 design system", "Default components"] },
  {
    name: "Pro",
    price: "$29",
    features: ["Unlimited systems", "ProBlocks library", "Registry export"],
    selected: true,
  },
];

export default function Pricing5() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-lg gap-4 sm:grid-cols-2">
        {PLANS.map((p) => (
          <Card key={p.name} className={p.selected ? "ring-primary ring-2" : ""}>
            <CardHeader>
              <CardTitle>{p.name}</CardTitle>
              <p className="text-2xl font-semibold tracking-tight">
                {p.price}
                <span className="text-muted-foreground text-sm font-normal">/mo</span>
              </p>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1.5 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check size={14} strokeWidth={2} className="text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={p.selected ? "default" : "outline"}>
                Choose
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
