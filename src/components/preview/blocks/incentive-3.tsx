import { RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const ITEMS = [
  { icon: Truck, title: "Free shipping over $50" },
  { icon: RotateCcw, title: "30-day returns" },
  { icon: ShieldCheck, title: "2-year warranty" },
];

export default function Incentive3() {
  return (
    <div className="px-6 py-4">
      <div className="mx-auto flex max-w-4xl items-center justify-center gap-4 text-sm">
        {ITEMS.map((item, i) => (
          <div key={item.title} className="flex items-center gap-4">
            {i > 0 && <Separator orientation="vertical" className="h-4" />}
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <item.icon size={14} strokeWidth={1.75} />
              {item.title}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
