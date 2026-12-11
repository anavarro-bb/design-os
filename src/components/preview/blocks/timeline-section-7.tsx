import { CheckCircle2, GitBranch, PackageCheck, Rocket } from "lucide-react";

const STEPS = [
  { icon: GitBranch, title: "Branch the system", body: "Fork the base tokens for a new product line." },
  { icon: CheckCircle2, title: "Review changes", body: "Design and engineering sign off together." },
  { icon: PackageCheck, title: "Version the export", body: "Tag a release so consumers can pin it." },
  { icon: Rocket, title: "Roll out", body: "Teams update on their own schedule." },
];

export default function TimelineSection7() {
  return (
    <div className="px-6 py-14">
      <h2 className="text-center text-3xl font-semibold tracking-tight">Release process</h2>
      <div className="mx-auto mt-10 max-w-xl">
        {STEPS.map((step, i) => (
          <div key={step.title} className="relative flex gap-4 pb-8 last:pb-0">
            {i < STEPS.length - 1 && <span className="bg-border absolute top-9 left-[17px] h-full w-px" />}
            <div className="bg-primary/10 text-primary relative z-10 grid size-9 shrink-0 place-items-center rounded-lg">
              <step.icon size={16} strokeWidth={1.75} />
            </div>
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
