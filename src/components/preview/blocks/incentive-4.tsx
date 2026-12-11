import { CreditCard, Headset, RotateCcw, Truck } from "lucide-react";

const ITEMS = [
  { icon: Truck, title: "Free shipping" },
  { icon: RotateCcw, title: "Easy returns" },
  { icon: CreditCard, title: "Secure payment" },
  { icon: Headset, title: "24/7 support" },
];

export default function Incentive4() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-4">
        {ITEMS.map((item) => (
          <div key={item.title} className="rounded-xl border bg-card p-4 text-center ring-1 ring-foreground/10">
            <item.icon size={20} strokeWidth={1.75} className="mx-auto text-primary" />
            <p className="mt-2 text-sm font-medium">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
