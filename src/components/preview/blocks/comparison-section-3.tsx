import { Check, X } from "lucide-react";

const PROS = ["Ships with tokens and primitives", "Versioned, one CLI install", "Accessible by default"];
const CONS = ["Every project reinvents spacing", "No shared source of truth", "Contrast checked by hand, if at all"];

export default function ComparisonSection3() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Registry vs. one-off components</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-2xl gap-6 sm:grid-cols-2">
        <div className="rounded-xl border p-5">
          <p className="font-medium">With a registry</p>
          <ul className="mt-4 flex flex-col gap-3">
            {PROS.map((pro) => (
              <li key={pro} className="flex items-start gap-2 text-sm">
                <Check size={16} strokeWidth={2} className="text-primary mt-0.5 shrink-0" />
                {pro}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border p-5">
          <p className="text-muted-foreground font-medium">Without one</p>
          <ul className="mt-4 flex flex-col gap-3">
            {CONS.map((con) => (
              <li key={con} className="text-muted-foreground flex items-start gap-2 text-sm">
                <X size={16} strokeWidth={2} className="mt-0.5 shrink-0" />
                {con}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
