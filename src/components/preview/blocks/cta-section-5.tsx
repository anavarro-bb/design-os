import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const STATS = [
  { value: "62", label: "components" },
  { value: "3.4k", label: "registries shipped" },
  { value: "99.9%", label: "token coverage" },
];

export default function CtaSection5() {
  return (
    <div className="px-6 py-16 text-center">
      <h2 className="mx-auto max-w-xl text-3xl font-semibold tracking-tight text-balance">
        A system teams actually keep using
      </h2>
      <div className="mx-auto mt-8 flex max-w-xl items-center justify-center divide-x">
        {STATS.map((stat, i) => (
          <div key={stat.label} className={i === 0 ? "px-6" : "px-6 border-border"}>
            <p className="text-2xl font-semibold tracking-tight">{stat.value}</p>
            <p className="text-muted-foreground text-sm">{stat.label}</p>
          </div>
        ))}
      </div>
      <Separator className="mx-auto mt-8 max-w-xs" />
      <Button className="mt-6">
        Start free
        <ArrowRight size={16} strokeWidth={2} />
      </Button>
    </div>
  );
}
