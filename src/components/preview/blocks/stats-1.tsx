import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const STATS = [
  { label: "Active systems", value: "1,204", delta: "+12.4%", up: true },
  { label: "Components shipped", value: "62,980", delta: "+8.1%", up: true },
  { label: "Registry installs", value: "9,340", delta: "+21.3%", up: true },
  { label: "Lint violations", value: "142", delta: "-18.0%", up: false },
];

export default function Stats1() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-5xl gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="bg-card p-5">
            <p className="text-muted-foreground text-sm">{s.label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight">{s.value}</p>
            <p className={`mt-1 flex items-center gap-1 text-xs ${s.up ? "text-primary" : "text-destructive"}`}>
              {s.up ? <ArrowUpRight size={14} strokeWidth={2} /> : <ArrowDownRight size={14} strokeWidth={2} />}
              {s.delta} this month
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
