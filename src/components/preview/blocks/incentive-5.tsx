import { RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const ITEMS = [
  { icon: Truck, title: "Free shipping", body: "Every order over $50 ships free." },
  { icon: RotateCcw, title: "30-day returns", body: "Full refund, no questions asked." },
  { icon: ShieldCheck, title: "2-year warranty", body: "Defects covered end to end." },
];

export default function Incentive5() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-3">
        {ITEMS.map((item) => (
          <Card key={item.title}>
            <CardContent className="flex items-start gap-3">
              <div className="bg-muted text-muted-foreground grid size-9 shrink-0 place-items-center rounded-lg">
                <item.icon size={16} strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-sm font-medium">{item.title}</p>
                <p className="text-muted-foreground mt-0.5 text-sm">{item.body}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
