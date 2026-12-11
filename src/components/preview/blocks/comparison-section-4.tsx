import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const TIERS = [
  { name: "Starter", price: "$0", badge: null, features: ["1 design system", "62 components"] },
  { name: "Pro", price: "$24", badge: "Most popular", features: ["Unlimited systems", "Full ProBlocks library", "Versioned exports"] },
  { name: "Team", price: "$59", badge: "Best value", features: ["Everything in Pro", "Shared workspaces", "Priority support"] },
];

export default function ComparisonSection4() {
  return (
    <div className="px-6 py-14">
      <h2 className="text-center text-3xl font-semibold tracking-tight">Pick your tier</h2>
      <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
        {TIERS.map((tier) => (
          <Card key={tier.name}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{tier.name}</CardTitle>
                {tier.badge && <Badge variant="secondary">{tier.badge}</Badge>}
              </div>
              <p className="mt-1 text-2xl font-semibold">{tier.price}<span className="text-muted-foreground text-sm font-normal">/mo</span></p>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-2.5">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check size={15} strokeWidth={2} className="text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={tier.badge ? "default" : "outline"}>Choose {tier.name}</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
