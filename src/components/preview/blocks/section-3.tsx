const STEPS = [
  { step: "1", title: "Install the registry", desc: "Point the shadcn CLI at the Nova registry URL." },
  { step: "2", title: "Add a component", desc: "Run the add command for any block you want to use." },
  { step: "3", title: "Wire your tokens", desc: "Swap the CSS variables for your own palette." },
];

export default function Section3() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-xl font-semibold tracking-tight">Getting started</h2>
        <ol className="mt-5 space-y-5">
          {STEPS.map((s) => (
            <li key={s.step} className="flex gap-3">
              <span className="bg-muted flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-medium">
                {s.step}
              </span>
              <div>
                <p className="text-sm font-medium">{s.title}</p>
                <p className="text-muted-foreground text-sm">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
