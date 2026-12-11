import { RotateCcw, ShieldCheck, Truck } from "lucide-react";

const ITEMS = [
  { icon: Truck, title: "Free shipping", body: "On every order over $50, delivered in 2-4 business days." },
  { icon: RotateCcw, title: "30-day returns", body: "Change your mind within 30 days for a full refund." },
  { icon: ShieldCheck, title: "2-year warranty", body: "Every product is covered against manufacturing defects." },
];

export default function Incentive2() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-3">
        {ITEMS.map((item) => (
          <div key={item.title} className="rounded-xl border bg-card p-5 ring-1 ring-foreground/10">
            <item.icon size={20} strokeWidth={1.75} className="text-primary" />
            <p className="mt-3 text-sm font-medium">{item.title}</p>
            <p className="text-muted-foreground mt-1 text-sm">{item.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
