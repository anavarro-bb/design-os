import { Progress } from "@/components/ui/progress";

const ADOPTION = [
  { label: "Components migrated", value: 92 },
  { label: "Tokens on the new pipeline", value: 100 },
  { label: "Pages passing contrast lint", value: 78 },
];

export default function FeatureSection27() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-muted-foreground text-sm font-medium">Migration status</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">Where the rollout stands</h2>
      </div>
      <div className="mx-auto mt-10 max-w-md space-y-5">
        {ADOPTION.map((row) => (
          <div key={row.label}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-medium">{row.label}</span>
              <span className="text-muted-foreground tabular-nums">{row.value}%</span>
            </div>
            <Progress value={row.value} />
          </div>
        ))}
      </div>
    </div>
  );
}
