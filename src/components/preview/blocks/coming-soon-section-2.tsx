const STATS = [
  { value: "12", label: "Days" },
  { value: "08", label: "Hours" },
  { value: "41", label: "Minutes" },
  { value: "09", label: "Seconds" },
];

export default function ComingSoonSection2() {
  return (
    <div className="px-6 py-24 text-center">
      <p className="text-primary text-sm font-medium tracking-wide uppercase">Launching soon</p>
      <h1 className="mx-auto mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-balance">
        The v3 registry drops next week
      </h1>
      <div className="mx-auto mt-10 flex max-w-sm justify-center gap-3">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-1 flex-col gap-1 rounded-xl border p-4">
            <span className="text-2xl font-semibold tabular-nums">{stat.value}</span>
            <span className="text-muted-foreground text-xs">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
