const STEPS = [
  { title: "Install the registry", body: "Point the shadcn CLI at your registry URL to pull tokens and components into a fresh project." },
  { title: "Wire your pages", body: "Compose blocks from the registry — each one already reads from your tokens." },
  { title: "Tune the theme", body: "Adjust color, radius and spacing live and watch every page update together." },
  { title: "Export and ship", body: "Publish a new registry version; downstream apps pull it on their own schedule." },
];

export default function FeatureSection15() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-muted-foreground text-sm font-medium">Getting started</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">Four steps to a shipped system</h2>
      </div>
      <ol className="mx-auto mt-10 max-w-2xl space-y-6">
        {STEPS.map((s, i) => (
          <li key={s.title} className="flex gap-4">
            <span className="bg-primary text-primary-foreground flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-medium">
              {i + 1}
            </span>
            <div>
              <h3 className="font-medium">{s.title}</h3>
              <p className="text-muted-foreground mt-0.5 text-sm">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
