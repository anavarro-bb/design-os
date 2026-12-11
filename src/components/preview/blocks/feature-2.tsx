import { GitBranch, Layers, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const STEPS = [
  { icon: Layers, title: "Pick a style", body: "Start from a vetted shadcn style, not a blank canvas." },
  { icon: Sparkles, title: "Tune every token", body: "Color, radius, shadow and spacing adjust live across the app." },
  { icon: GitBranch, title: "Export the registry", body: "The CLI installs your exact system into any Next.js project." },
];

export default function Feature2() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <Badge variant="secondary">How it works</Badge>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight">From style to registry in three steps</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-3">
        {STEPS.map(({ icon: Icon, title, body }, i) => (
          <div key={title} className="relative pl-0">
            <div className="flex items-center gap-2">
              <div className="bg-muted grid size-8 place-items-center rounded-full text-sm font-medium">
                {i + 1}
              </div>
              <Icon size={16} strokeWidth={1.75} className="text-muted-foreground" />
            </div>
            <Separator className="mt-4 mb-3" />
            <h3 className="font-medium">{title}</h3>
            <p className="text-muted-foreground mt-1 text-sm">{body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
