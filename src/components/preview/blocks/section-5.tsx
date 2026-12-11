const STATS = [
  { label: "Components shipped", value: "128" },
  { label: "Teams using Nova", value: "34" },
  { label: "Avg. review time", value: "2.1h" },
];

export default function Section5() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-xl font-semibold tracking-tight">Nova in numbers</h2>
        <div className="mt-5 grid grid-cols-3 divide-x rounded-xl border text-center">
          {STATS.map((s) => (
            <div key={s.label} className="px-4 py-5">
              <p className="text-2xl font-semibold tracking-tight">{s.value}</p>
              <p className="text-muted-foreground mt-1 text-xs">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
