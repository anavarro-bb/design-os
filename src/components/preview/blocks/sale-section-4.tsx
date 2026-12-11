import { Badge } from "@/components/ui/badge";

const CATEGORIES = [
  { name: "Lighting", discount: "30% off" },
  { name: "Audio", discount: "25% off" },
  { name: "Furniture", discount: "40% off" },
];

export default function SaleSection4() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">End of season sale</h2>
          <Badge>Limited time</Badge>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {CATEGORIES.map((c) => (
            <div key={c.name} className="rounded-xl border bg-card p-5 ring-1 ring-foreground/10">
              <p className="text-sm font-medium">{c.name}</p>
              <p className="mt-1 text-2xl font-semibold text-primary">{c.discount}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
