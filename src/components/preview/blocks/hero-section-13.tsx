import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const POINTS = [
  "Token-driven light and dark themes",
  "Every primitive from the shadcn registry",
  "One-command install for the whole system",
];

export default function HeroSection13() {
  return (
    <div className="px-6 py-20 md:max-w-xl">
      <h1 className="text-4xl font-semibold tracking-tight text-balance">
        Everything your design system needs, nothing it doesn&apos;t
      </h1>
      <p className="text-muted-foreground mt-4 text-pretty">
        Built for teams who want full control over tokens without maintaining a component library
        from scratch.
      </p>
      <ul className="mt-6 space-y-3">
        {POINTS.map((point) => (
          <li key={point} className="flex items-start gap-2.5 text-sm">
            <Check size={16} strokeWidth={2} className="text-primary mt-0.5 shrink-0" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <Button className="mt-7">Start free</Button>
    </div>
  );
}
