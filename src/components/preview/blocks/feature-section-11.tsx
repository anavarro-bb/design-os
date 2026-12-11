import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const CHECKLIST = [
  "Every component ships with a Figma-matched default",
  "Tokens compile to CSS variables, no runtime cost",
  "Contrast and spacing are linted before export",
  "Registries version independently from your app",
];

export default function FeatureSection11() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-4xl items-center gap-10 sm:grid-cols-2">
        <div>
          <p className="text-muted-foreground text-sm font-medium">Platform</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance">
            The only system you need to maintain
          </h2>
          <p className="text-muted-foreground mt-3 text-sm text-pretty">
            Stop rebuilding the same button and badge in every project. One token set, one
            component library, one export pipeline.
          </p>
          <Button className="mt-6">Explore the registry</Button>
        </div>
        <ul className="space-y-3">
          {CHECKLIST.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check size={16} strokeWidth={2} className="text-primary mt-0.5 shrink-0" />
              <span className="text-sm">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
