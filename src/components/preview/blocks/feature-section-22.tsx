import { Boxes, Gauge, Layers, Palette } from "lucide-react";

const FEATURES = [
  { icon: Palette, title: "Tokens" },
  { icon: Boxes, title: "Components" },
  { icon: Layers, title: "Theming" },
  { icon: Gauge, title: "Linting" },
];

export default function FeatureSection22() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Minimal by design</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-4">
        {FEATURES.map(({ icon: Icon, title }) => (
          <div key={title} className="bg-background flex flex-col items-center gap-2 px-4 py-8 text-center">
            <Icon size={20} strokeWidth={1.5} />
            <span className="text-sm font-medium">{title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
