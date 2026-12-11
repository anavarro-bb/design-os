const METRICS = [
  { value: "62", label: "Components in the base registry" },
  { value: "3.1k", label: "Teams running on the token pipeline" },
  { value: "99.9%", label: "Contrast checks passed on first export" },
  { value: "12ms", label: "Average token resolution at build time" },
];

export default function FeatureSection12() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-muted-foreground text-sm font-medium">By the numbers</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">A system teams actually trust</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-8 sm:grid-cols-4">
        {METRICS.map((m) => (
          <div key={m.label} className="text-center">
            <p className="text-3xl font-semibold tracking-tight">{m.value}</p>
            <p className="text-muted-foreground mt-1 text-xs text-pretty">{m.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
