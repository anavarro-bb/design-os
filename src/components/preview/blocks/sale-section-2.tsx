import { Button } from "@/components/ui/button";

const COUNTDOWN = [
  { label: "Days", value: "03" },
  { label: "Hours", value: "14" },
  { label: "Min", value: "52" },
  { label: "Sec", value: "09" },
];

export default function SaleSection2() {
  return (
    <div className="px-6 py-12">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-muted-foreground text-sm font-medium">Flash sale</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">30% off ends soon</h2>
        <div className="mx-auto mt-6 grid max-w-sm grid-cols-4 gap-2">
          {COUNTDOWN.map((c) => (
            <div key={c.label} className="rounded-xl border bg-card py-3 ring-1 ring-foreground/10">
              <p className="text-2xl font-semibold tabular-nums">{c.value}</p>
              <p className="text-muted-foreground text-xs">{c.label}</p>
            </div>
          ))}
        </div>
        <Button className="mt-6">Shop now</Button>
      </div>
    </div>
  );
}
