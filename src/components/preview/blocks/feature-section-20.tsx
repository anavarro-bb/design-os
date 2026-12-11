import { Boxes, Gauge, GitBranch, Layers, Lock, Palette } from "lucide-react";

const FEATURES = [
  { icon: Palette, title: "Tokens" },
  { icon: Boxes, title: "62 components" },
  { icon: GitBranch, title: "Versioning" },
  { icon: Gauge, title: "Linting" },
  { icon: Lock, title: "Access control" },
  { icon: Layers, title: "Theming" },
];

export default function FeatureSection20() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto grid max-w-3xl grid-cols-3 divide-x divide-y rounded-lg border sm:grid-cols-6">
        {FEATURES.map(({ icon: Icon, title }) => (
          <div key={title} className="flex flex-col items-center gap-1.5 p-4 text-center">
            <Icon size={16} strokeWidth={1.75} className="text-muted-foreground" />
            <span className="text-xs font-medium">{title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
