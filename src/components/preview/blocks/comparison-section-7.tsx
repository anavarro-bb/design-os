import { Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CARDS = [
  { name: "This registry", features: ["62 accessible primitives", "Token-first theming", "One CLI install"], highlight: true },
  { name: "Generic UI kit", features: ["Fixed theme", "No ProBlocks", "Manual accessibility audits"], highlight: false },
  { name: "Build from scratch", features: ["Full control", "Months of setup", "Ongoing maintenance"], highlight: false },
];

export default function ComparisonSection7() {
  return (
    <div className="px-6 py-14">
      <h2 className="text-center text-3xl font-semibold tracking-tight">Three ways to get a design system</h2>
      <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
        {CARDS.map((card) => (
          <Card key={card.name} className={card.highlight ? "ring-primary/50 ring-2" : undefined}>
            <CardHeader>
              <CardTitle>{card.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-2.5">
                {card.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check size={15} strokeWidth={2} className={card.highlight ? "text-primary" : "text-muted-foreground"} />
                    {f}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
