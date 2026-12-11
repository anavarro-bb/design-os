const SECTIONS = [
  { title: "Define once", body: "Color, radius, spacing and shadow tokens are declared in a single JSON source of truth." },
  { title: "Resolve everywhere", body: "The build pipeline compiles tokens to CSS variables consumed by every component." },
  { title: "Override safely", body: "A child theme can override individual tokens without forking the base registry." },
  { title: "Ship with confidence", body: "Each export is diffed against the last release so breaking token changes never ship silently." },
];

export default function FeatureSection13() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-5xl gap-10 sm:grid-cols-[minmax(0,240px)_1fr]">
        <div className="sm:sticky sm:top-14 sm:self-start">
          <p className="text-muted-foreground text-sm font-medium">Architecture</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">How tokens flow through the system</h2>
        </div>
        <div className="space-y-8">
          {SECTIONS.map((s, i) => (
            <div key={s.title} className="flex gap-4">
              <span className="text-muted-foreground font-mono text-sm">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-medium">{s.title}</h3>
                <p className="text-muted-foreground mt-1 text-sm">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
