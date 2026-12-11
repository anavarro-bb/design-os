import { Button } from "@/components/ui/button";

const STATS = [
  { value: "48", label: "Tokens per theme" },
  { value: "120+", label: "Components shipped" },
  { value: "3.2k", label: "Registries installed" },
];

export default function HeroSection10() {
  return (
    <div className="px-6 py-20 text-center">
      <h1 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight text-balance">
        Every token traced from source to screen
      </h1>
      <p className="text-muted-foreground mx-auto mt-4 max-w-lg text-pretty">
        Edit a value once and watch it propagate through every component, block and exported
        registry file.
      </p>
      <Button className="mt-7">See it in action</Button>
      <div className="mx-auto mt-12 flex max-w-lg items-center justify-center divide-x">
        {STATS.map(({ value, label }) => (
          <div key={label} className="flex-1 px-4">
            <p className="text-2xl font-semibold tracking-tight">{value}</p>
            <p className="text-muted-foreground mt-1 text-xs text-pretty">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
