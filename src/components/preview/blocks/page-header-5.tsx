import { Blocks, Palette, Type } from "lucide-react";

const SECTIONS = [
  { label: "Color", icon: Palette, active: true },
  { label: "Typography", icon: Type },
  { label: "ProBlocks", icon: Blocks },
];

export default function PageHeader5() {
  return (
    <div className="bg-background px-6 pt-6">
      <h1 className="text-2xl font-semibold tracking-tight">Nova design system</h1>
      <p className="text-muted-foreground mt-1 text-sm">Edit a section to see it update everywhere.</p>
      <div className="mt-5 flex gap-1 border-b">
        {SECTIONS.map((s) => (
          <div
            key={s.label}
            className={`flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-sm ${s.active ? "border-foreground font-medium" : "text-muted-foreground border-transparent"}`}
          >
            <s.icon size={14} strokeWidth={1.75} />
            {s.label}
          </div>
        ))}
      </div>
    </div>
  );
}
