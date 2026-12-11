import { ArrowRight } from "lucide-react";

export default function StatsSection8() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-2xl font-semibold tracking-tight">Before the registry, after the registry</h2>
        <div className="mt-8 grid items-center gap-6 sm:grid-cols-[1fr_auto_1fr]">
          <div className="rounded-xl border bg-card p-6 text-center ring-1 ring-foreground/10">
            <p className="text-muted-foreground text-sm">Before</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight">6 weeks</p>
            <p className="text-muted-foreground mt-1 text-sm">to ship a new surface</p>
          </div>
          <ArrowRight size={20} strokeWidth={1.75} className="text-muted-foreground mx-auto hidden sm:block" />
          <div className="rounded-xl border bg-card p-6 text-center ring-1 ring-foreground/10">
            <p className="text-muted-foreground text-sm">After</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-primary">4 days</p>
            <p className="text-muted-foreground mt-1 text-sm">to ship a new surface</p>
          </div>
        </div>
      </div>
    </div>
  );
}
