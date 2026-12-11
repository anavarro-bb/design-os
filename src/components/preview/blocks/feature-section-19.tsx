const EVENTS = [
  { date: "v1.0", title: "Core token pipeline", body: "Color, radius and spacing tokens ship as CSS variables for the first time." },
  { date: "v1.4", title: "Registry export", body: "Any system can be published and installed via the shadcn CLI." },
  { date: "v2.0", title: "Contrast linting", body: "Every export is checked against WCAG AA before it completes." },
  { date: "v2.3", title: "Private registries", body: "Enterprise teams gate distribution behind their own auth." },
];

export default function FeatureSection19() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-muted-foreground text-sm font-medium">Release history</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">How the system got here</h2>
      </div>
      <div className="mx-auto mt-10 max-w-xl border-l pl-6">
        {EVENTS.map((e) => (
          <div key={e.date} className="relative pb-8 last:pb-0">
            <span className="bg-primary absolute top-1 -left-[29px] size-2.5 rounded-full" />
            <p className="text-muted-foreground font-mono text-xs">{e.date}</p>
            <h3 className="mt-1 font-medium">{e.title}</h3>
            <p className="text-muted-foreground mt-0.5 text-sm">{e.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
