import { Package, ShoppingBag, Star, Users } from "lucide-react";

const STATS = [
  { icon: Users, label: "Customers", value: "28,402" },
  { icon: ShoppingBag, label: "Orders", value: "9,340" },
  { icon: Package, label: "Products", value: "612" },
  { icon: Star, label: "Avg. rating", value: "4.8" },
];

export default function StatsSection7() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto flex max-w-4xl flex-wrap justify-between gap-6">
        {STATS.map((s) => (
          <div key={s.label} className="flex items-center gap-3">
            <div className="bg-muted text-muted-foreground grid size-9 place-items-center rounded-lg">
              <s.icon size={16} strokeWidth={1.75} />
            </div>
            <div>
              <p className="text-lg font-semibold tracking-tight">{s.value}</p>
              <p className="text-muted-foreground text-xs">{s.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
