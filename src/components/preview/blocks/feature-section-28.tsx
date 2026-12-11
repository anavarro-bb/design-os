import { Check, PlayCircle } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const CHECKLIST = [
  "Walks through installing the registry via the shadcn CLI",
  "Shows live token edits propagating across components",
  "Covers exporting a private registry for your org",
];

export default function FeatureSection28() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-4xl items-center gap-10 sm:grid-cols-2">
        <AspectRatio ratio={16 / 9} className="bg-muted text-muted-foreground relative flex items-center justify-center rounded-lg border">
          <PlayCircle size={32} strokeWidth={1.5} />
          <span className="absolute bottom-2 left-2 text-xs">Product walkthrough · 4:12</span>
        </AspectRatio>
        <div>
          <p className="text-muted-foreground text-sm font-medium">Watch it in action</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-balance">
            See the full system in four minutes
          </h2>
          <ul className="mt-4 space-y-2.5">
            {CHECKLIST.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check size={16} strokeWidth={2} className="text-primary mt-0.5 shrink-0" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
