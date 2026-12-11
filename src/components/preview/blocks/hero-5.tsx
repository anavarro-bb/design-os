import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const CHIPS = [
  { label: "Components", value: "62" },
  { label: "Tokens", value: "140+" },
  { label: "Registries shipped", value: "9.3k" },
];

export default function Hero5() {
  return (
    <div className="px-6 py-16">
      <div className="max-w-2xl">
        <Badge variant="secondary">Design systems, compiled</Badge>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance">
          Stop maintaining three copies of the same button
        </h1>
        <p className="text-muted-foreground mt-4 text-pretty">
          Pick a style, tune every token, and hand engineering a registry that installs with one
          command.
        </p>
        <div className="mt-7 flex gap-3">
          <Button>Start free</Button>
          <Button variant="ghost">Talk to sales</Button>
        </div>
      </div>
      <Separator className="my-10" />
      <div className="flex max-w-2xl justify-between gap-6">
        {CHIPS.map((c) => (
          <div key={c.label}>
            <p className="text-2xl font-semibold tracking-tight">{c.value}</p>
            <p className="text-muted-foreground text-sm">{c.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
