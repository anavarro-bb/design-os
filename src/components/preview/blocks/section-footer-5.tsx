import { Button } from "@/components/ui/button";

const LEGEND = [
  { color: "bg-primary", label: "Stable" },
  { color: "bg-muted-foreground", label: "Beta" },
  { color: "bg-destructive", label: "Deprecated" },
];

export default function SectionFooter5() {
  return (
    <div className="flex items-center justify-between border-t px-6 py-3">
      <div className="flex items-center gap-4">
        {LEGEND.map((l) => (
          <div key={l.label} className="flex items-center gap-1.5 text-sm">
            <span className={`size-2 rounded-full ${l.color}`} />
            <span className="text-muted-foreground">{l.label}</span>
          </div>
        ))}
      </div>
      <Button variant="outline" size="sm">View changelog</Button>
    </div>
  );
}
