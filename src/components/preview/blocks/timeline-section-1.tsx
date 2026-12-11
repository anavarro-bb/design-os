const STEPS = [
  { title: "Define tokens", body: "Color, radius and spacing land as variables, not hardcoded values." },
  { title: "Compose primitives", body: "62 accessible components build on the same base." },
  { title: "Publish the registry", body: "Export a versioned package the CLI installs anywhere." },
  { title: "Install and extend", body: "Teams pull the registry and extend it with their own blocks." },
];

export default function TimelineSection1() {
  return (
    <div className="px-6 py-14">
      <h2 className="text-center text-3xl font-semibold tracking-tight">How a system comes together</h2>
      <div className="mx-auto mt-10 max-w-xl">
        {STEPS.map((step, i) => (
          <div key={step.title} className="relative flex gap-4 pb-8 last:pb-0">
            {i < STEPS.length - 1 && <span className="bg-border absolute top-6 left-[11px] h-full w-px" />}
            <span className="bg-primary text-primary-foreground relative z-10 grid size-6 shrink-0 place-items-center rounded-full text-xs font-medium">
              {i + 1}
            </span>
            <div>
              <p className="font-medium">{step.title}</p>
              <p className="text-muted-foreground mt-1 text-sm">{step.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
