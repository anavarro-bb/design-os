import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const TIERS = [
  { name: "Free", price: "$0", blurb: "One system, default styles.", features: ["1 design system", "62 components", "Light and dark tokens"] },
  { name: "Pro", price: "$29", blurb: "Everything, including custom components.", features: ["Unlimited systems", "ProBlocks library", "Custom components", "Registry export"], featured: true },
  { name: "Team", price: "$99", blurb: "Share systems across a team.", features: ["Everything in Pro", "Shared workspaces", "Review comments"] },
];

export default function Pricing1() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-muted-foreground text-sm font-medium">Pricing</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">One system, every surface</h2>
        <p className="text-muted-foreground mt-3">
          Start free. Upgrade when you need custom components and the full block library.
        </p>
      </div>
      <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
        {TIERS.map((tier) => (
          <Card key={tier.name} className={tier.featured ? "border-primary/40 shadow-sm" : ""}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {tier.name}
                {tier.featured && <Badge>Popular</Badge>}
              </CardTitle>
              <CardDescription>{tier.blurb}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-3xl font-semibold">
                {tier.price}
                <span className="text-muted-foreground ml-1 text-sm font-normal">/month</span>
              </p>
              <ul className="space-y-2 text-sm">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check size={16} strokeWidth={2} className="text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={tier.featured ? "default" : "outline"}>
                Choose {tier.name}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
