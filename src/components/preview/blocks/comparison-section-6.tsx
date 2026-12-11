import { ArrowRight } from "lucide-react";

export default function ComparisonSection6() {
  return (
    <div className="px-6 py-14">
      <h2 className="text-center text-3xl font-semibold tracking-tight">Before and after the registry</h2>
      <div className="mx-auto mt-10 flex max-w-3xl items-center gap-4 sm:gap-6">
        <div className="flex-1 rounded-xl border p-5">
          <p className="text-muted-foreground text-sm font-medium">Before</p>
          <p className="mt-2 text-sm">Every team styled buttons, cards and tables from scratch. Reviews caught inconsistencies late.</p>
        </div>
        <ArrowRight size={20} strokeWidth={2} className="text-muted-foreground shrink-0" />
        <div className="flex-1 rounded-xl border p-5">
          <p className="text-primary text-sm font-medium">After</p>
          <p className="mt-2 text-sm">One CLI install gives every team the same accessible primitives and tokens.</p>
        </div>
      </div>
    </div>
  );
}
