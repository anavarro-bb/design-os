import { Component, Database, FileText, Gauge, Lock, Palette } from "lucide-react";

const LEFT = [
  { icon: Component, title: "62 components", body: "Every primitive from button to data table, pre-wired to tokens." },
  { icon: Palette, title: "Live theming", body: "Edit color, radius and spacing and see the change everywhere." },
  { icon: Database, title: "Data binding", body: "Connect blocks to real data without leaving the editor." },
];

const RIGHT = [
  { icon: FileText, title: "Docs on export", body: "Every registry ships with usage docs generated from its own props." },
  { icon: Gauge, title: "Contrast linting", body: "Automated AA checks run before any export completes." },
  { icon: Lock, title: "Access control", body: "Designers tune tokens; engineers approve what ships." },
];

export default function FeatureSection17() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Everything the system covers</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-4xl gap-x-10 gap-y-6 sm:grid-cols-2">
        {[...LEFT, ...RIGHT].map(({ icon: Icon, title, body }) => (
          <div key={title} className="flex gap-3">
            <Icon size={18} strokeWidth={1.75} className="text-muted-foreground mt-0.5 shrink-0" />
            <div>
              <h3 className="text-sm font-medium">{title}</h3>
              <p className="text-muted-foreground mt-0.5 text-sm">{body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
