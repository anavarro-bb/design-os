import { Armchair, Lamp, Speaker, Watch } from "lucide-react";

const CATEGORIES = [
  { name: "Lighting", count: 24, icon: Lamp },
  { name: "Audio", count: 18, icon: Speaker },
  { name: "Watches", count: 9, icon: Watch },
  { name: "Furniture", count: 31, icon: Armchair },
];

export default function ProductCategorySection5() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-2xl font-semibold tracking-tight">Browse by category</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <div key={c.name} className="rounded-xl border bg-card p-5 ring-1 ring-foreground/10 transition-colors hover:bg-muted/40">
              <div className="bg-muted text-muted-foreground grid size-9 place-items-center rounded-lg">
                <c.icon size={16} strokeWidth={1.75} />
              </div>
              <p className="mt-3 text-sm font-medium">{c.name}</p>
              <p className="text-muted-foreground text-xs">{c.count} products</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
