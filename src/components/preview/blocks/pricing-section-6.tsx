import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const ROWS = [
  { feature: "Design systems", free: "1", pro: "Unlimited" },
  { feature: "ProBlocks library", free: false, pro: true },
  { feature: "Registry export", free: false, pro: true },
  { feature: "Custom components", free: false, pro: true },
];

export default function PricingSection6() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-center text-2xl font-semibold tracking-tight">Compare plans</h2>
        <div className="mt-8 overflow-hidden rounded-xl border">
          <div className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b bg-muted/40 px-5 py-3 text-sm font-medium">
            <span>Feature</span>
            <span className="text-center">Free</span>
            <span className="text-center">Pro</span>
          </div>
          {ROWS.map((row) => (
            <div key={row.feature} className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b px-5 py-3 text-sm last:border-b-0">
              <span className="text-muted-foreground">{row.feature}</span>
              <span className="text-center">
                {typeof row.free === "boolean" ? (
                  row.free ? <Check size={16} strokeWidth={1.75} className="mx-auto text-primary" /> : <X size={16} strokeWidth={1.75} className="mx-auto text-muted-foreground" />
                ) : (
                  row.free
                )}
              </span>
              <span className="text-center">
                {typeof row.pro === "boolean" ? (
                  row.pro ? <Check size={16} strokeWidth={1.75} className="mx-auto text-primary" /> : <X size={16} strokeWidth={1.75} className="mx-auto text-muted-foreground" />
                ) : (
                  row.pro
                )}
              </span>
            </div>
          ))}
        </div>
        <Button className="mt-6 w-full">Upgrade to Pro</Button>
      </div>
    </div>
  );
}
