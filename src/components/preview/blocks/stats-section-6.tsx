const SECONDARY = [
  { label: "Orders this month", value: "1,204" },
  { label: "Avg. order value", value: "$86" },
  { label: "Return rate", value: "2.1%" },
];

export default function StatsSection6() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-muted-foreground text-sm font-medium">Total revenue</p>
          <p className="mt-2 text-5xl font-semibold tracking-tight">$482K</p>
          <p className="text-muted-foreground mt-2 text-sm">Across all storefronts, year to date.</p>
        </div>
        <div className="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-3">
          {SECONDARY.map((s) => (
            <div key={s.label} className="bg-card p-5">
              <p className="text-muted-foreground text-sm">{s.label}</p>
              <p className="mt-2 text-xl font-semibold tracking-tight">{s.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
