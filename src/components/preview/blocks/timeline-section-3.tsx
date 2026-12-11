import { cn } from "cn";

const EVENTS = [
  { title: "Idea", body: "A pattern repeats across three products." },
  { title: "Draft primitive", body: "Built once, reviewed by design and engineering." },
  { title: "Ship to registry", body: "Versioned, documented, ready to install." },
  { title: "Adopt everywhere", body: "Every team pulls the same component." },
];

export default function TimelineSection3() {
  return (
    <div className="px-6 py-14">
      <h2 className="text-center text-3xl font-semibold tracking-tight">From idea to shared primitive</h2>
      <div className="relative mx-auto mt-10 max-w-xl">
        <span className="bg-border absolute top-0 bottom-0 left-1/2 hidden w-px sm:block" />
        {EVENTS.map((event, i) => (
          <div key={event.title} className={cn("relative flex items-center gap-6 py-5", i % 2 === 1 && "sm:flex-row-reverse sm:text-right")}>
            <div className="flex-1">
              <p className="font-medium">{event.title}</p>
              <p className="text-muted-foreground mt-1 text-sm">{event.body}</p>
            </div>
            <span className="bg-primary absolute left-1/2 hidden size-2.5 -translate-x-1/2 rounded-full sm:block" />
            <div className="flex-1 sm:block" />
          </div>
        ))}
      </div>
    </div>
  );
}
