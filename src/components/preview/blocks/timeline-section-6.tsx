const STEPS = ["Sign up", "Install the CLI", "Pick your primitives", "Ship your first block"];

export default function TimelineSection6() {
  return (
    <div className="px-6 py-14">
      <h2 className="text-center text-3xl font-semibold tracking-tight">Up and running in four steps</h2>
      <div className="mx-auto mt-10 flex max-w-sm flex-col gap-5">
        {STEPS.map((step, i) => (
          <div key={step} className="flex items-center gap-3 rounded-lg border p-3">
            <span className="text-muted-foreground w-5 shrink-0 text-sm font-medium tabular-nums">{i + 1}</span>
            <span className="text-sm font-medium">{step}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
