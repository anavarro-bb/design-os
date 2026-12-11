import { RotateCcw, ShieldCheck, Truck } from "lucide-react";

const ITEMS = [
  { icon: Truck, title: "Free shipping" },
  { icon: RotateCcw, title: "30-day returns" },
  { icon: ShieldCheck, title: "2-year warranty" },
];

export default function Incentive1() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-3">
        {ITEMS.map((item) => (
          <div key={item.title} className="flex flex-col items-center gap-2 text-center">
            <item.icon size={22} strokeWidth={1.75} className="text-primary" />
            <p className="text-sm font-medium">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
