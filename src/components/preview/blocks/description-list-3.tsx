import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";

const ROWS = [
  { label: "Workspace name", value: "Nova Systems" },
  { label: "Plan", value: "Pro, billed monthly" },
  { label: "Owner", value: "Iris Novak" },
];

export default function DescriptionList3() {
  return (
    <div className="px-6 py-10">
      <dl className="mx-auto max-w-md divide-y rounded-xl border text-sm">
        {ROWS.map((r) => (
          <div key={r.label} className="flex items-center justify-between px-4 py-3">
            <div>
              <dt className="text-muted-foreground">{r.label}</dt>
              <dd className="mt-0.5 font-medium">{r.value}</dd>
            </div>
            <Button variant="ghost" size="icon-sm" aria-label={`Edit ${r.label}`}>
              <Pencil size={14} strokeWidth={1.75} />
            </Button>
          </div>
        ))}
      </dl>
    </div>
  );
}
