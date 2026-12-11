const STEPS = [
  { title: "Audit", body: "List every component already in use." },
  { title: "Tokenize", body: "Replace hardcoded values with variables." },
  { title: "Compose", body: "Rebuild on shared primitives." },
  { title: "Publish", body: "Export the registry for every team." },
];

export default function TimelineSection2() {
  return (
    <div className="px-6 py-14">
      <h2 className="text-center text-3xl font-semibold tracking-tight">Four steps to a shared system</h2>
      <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-4">
        {STEPS.map((step, i) => (
          <div key={step.title} className="relative flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="bg-primary text-primary-foreground grid size-6 shrink-0 place-items-center rounded-full text-xs font-medium">
                {i + 1}
              </span>
              {i < STEPS.length - 1 && <span className="bg-border hidden h-px flex-1 sm:block" />}
            </div>
            <p className="font-medium">{step.title}</p>
            <p className="text-muted-foreground text-sm">{step.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
