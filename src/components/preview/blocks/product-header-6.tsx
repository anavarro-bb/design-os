import { Check, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";

const ROWS = [
  { label: "Battery life", pro: "18h", standard: "12h" },
  { label: "Noise cancelling", pro: true, standard: false },
];

export default function ProductHeader6() {
  return (
    <div className="bg-background px-6 py-10">
      <h1 className="text-2xl font-semibold tracking-tight">Pulse Headphones Pro</h1>
      <p className="mt-1 text-xl font-semibold">$249.00</p>
      <div className="mt-5 max-w-md divide-y rounded-lg border text-sm">
        <div className="text-muted-foreground grid grid-cols-3 gap-2 px-3 py-2">
          <span>Compare</span>
          <span className="font-medium text-foreground">Pro</span>
          <span>Standard</span>
        </div>
        {ROWS.map((r) => (
          <div key={r.label} className="grid grid-cols-3 gap-2 px-3 py-2">
            <span className="text-muted-foreground">{r.label}</span>
            <span>{typeof r.pro === "boolean" ? (r.pro ? <Check size={14} /> : <Minus size={14} />) : r.pro}</span>
            <span>{typeof r.standard === "boolean" ? (r.standard ? <Check size={14} /> : <Minus size={14} />) : r.standard}</span>
          </div>
        ))}
      </div>
      <Button className="mt-5">Add to cart</Button>
    </div>
  );
}
