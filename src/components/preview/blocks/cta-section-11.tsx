import { ArrowRight, Layers, Palette, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

const FEATURES = [
  { icon: Palette, text: "Token editor with live preview" },
  { icon: Layers, text: "62 components, every variant" },
  { icon: Rocket, text: "One-command registry export" },
];

export default function CtaSection11() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto grid max-w-4xl items-center gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-balance">
            Everything after the first token change
          </h2>
          <p className="text-muted-foreground mt-3 text-pretty">
            A single workspace that turns a style choice into a shippable system.
          </p>
          <Button className="mt-6">
            See it in action
            <ArrowRight size={16} strokeWidth={2} />
          </Button>
        </div>
        <ul className="space-y-4">
          {FEATURES.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3">
              <div className="bg-muted text-foreground grid size-9 shrink-0 place-items-center rounded-lg">
                <Icon size={16} strokeWidth={1.75} />
              </div>
              <span className="text-sm">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
