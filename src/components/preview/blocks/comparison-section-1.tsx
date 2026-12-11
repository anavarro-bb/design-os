import { Check, X } from "lucide-react";

const ROWS = [
  "Token-first styling",
  "Composable primitives",
  "Versioned registry export",
  "Dark mode out of the box",
];

export default function ComparisonSection1() {
  return (
    <div className="px-6 py-14">
      <h2 className="text-center text-3xl font-semibold tracking-tight">Us vs. the old way</h2>
      <div className="mx-auto mt-10 grid max-w-2xl grid-cols-[1fr_auto_auto] gap-y-3 text-sm">
        <div />
        <div className="text-center font-medium">Us</div>
        <div className="text-muted-foreground text-center font-medium">Hand-rolled UI</div>
        {ROWS.map((row) => (
          <div key={row} className="col-span-3 grid grid-cols-[1fr_auto_auto] items-center gap-4 border-t py-3">
            <span>{row}</span>
            <Check size={18} strokeWidth={2} className="text-primary mx-auto" />
            <X size={18} strokeWidth={2} className="text-muted-foreground mx-auto" />
          </div>
        ))}
      </div>
    </div>
  );
}
