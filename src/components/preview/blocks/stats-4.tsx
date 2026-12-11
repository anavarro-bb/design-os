import { Badge } from "@/components/ui/badge";

const ROWS = [
  { label: "Free", value: 1840, widthClass: "w-[51%]", color: "bg-muted-foreground/40" },
  { label: "Pro", value: 1340, widthClass: "w-[37%]", color: "bg-primary" },
  { label: "Team", value: 420, widthClass: "w-[12%]", color: "bg-primary/60" },
];

export default function Stats4() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight">Plans by active workspace</h2>
          <Badge variant="secondary">3,600 total</Badge>
        </div>
        <div className="space-y-4">
          {ROWS.map((r) => (
            <div key={r.label}>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="font-medium">{r.label}</span>
                <span className="text-muted-foreground">{r.value.toLocaleString()}</span>
              </div>
              <div className="bg-muted h-2 overflow-hidden rounded-full">
                <div className={`h-full rounded-full ${r.color} ${r.widthClass}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
