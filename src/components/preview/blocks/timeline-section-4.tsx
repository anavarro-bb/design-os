import { Badge } from "@/components/ui/badge";

const EVENTS = [
  { date: "Jan 2025", title: "Registry v1 launched", status: "Shipped" },
  { date: "Jun 2025", title: "Dark mode tokens", status: "Shipped" },
  { date: "Nov 2025", title: "Chart primitives", status: "Shipped" },
  { date: "Q1 2026", title: "Motion presets", status: "In progress" },
];

export default function TimelineSection4() {
  return (
    <div className="px-6 py-14">
      <h2 className="text-center text-3xl font-semibold tracking-tight">Roadmap</h2>
      <div className="mx-auto mt-10 max-w-xl">
        {EVENTS.map((event, i) => (
          <div key={event.title} className="relative flex gap-4 pb-8 last:pb-0">
            {i < EVENTS.length - 1 && <span className="bg-border absolute top-6 left-[11px] h-full w-px" />}
            <span className="bg-primary relative z-10 mt-1.5 size-2.5 shrink-0 translate-x-[7px] rounded-full" />
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="font-medium">{event.title}</p>
                <Badge variant={event.status === "Shipped" ? "secondary" : "outline"}>{event.status}</Badge>
              </div>
              <p className="text-muted-foreground mt-1 text-xs">{event.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
