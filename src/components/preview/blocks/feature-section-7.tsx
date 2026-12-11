import { Layers, Palette } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const ROWS = [
  {
    icon: Layers,
    title: "A single source of truth",
    body: "Every token — color, radius, shadow, spacing — lives in one file that every component and block reads from.",
    label: "Token inspector",
  },
  {
    icon: Palette,
    title: "Live preview across the system",
    body: "Change an accent color once and watch buttons, badges and charts update together, in light and dark.",
    label: "Theme preview",
  },
];

export default function FeatureSection7() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">See the system update live</h2>
      </div>
      <div className="mx-auto mt-10 max-w-4xl space-y-12">
        {ROWS.map(({ icon: Icon, title, body, label }, i) => (
          <div key={title} className={`grid items-center gap-8 sm:grid-cols-2 ${i % 2 ? "sm:[&>*:first-child]:order-2" : ""}`}>
            <AspectRatio ratio={4 / 3} className="bg-muted text-muted-foreground flex items-center justify-center rounded-lg border">
              <span className="text-xs">{label}</span>
            </AspectRatio>
            <div>
              <Icon size={20} strokeWidth={1.75} className="text-primary" />
              <h3 className="mt-3 text-xl font-medium">{title}</h3>
              <p className="text-muted-foreground mt-2 text-sm">{body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
