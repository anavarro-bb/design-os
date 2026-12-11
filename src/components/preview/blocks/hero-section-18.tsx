import { ArrowRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function HeroSection18() {
  return (
    <div className="px-6 py-20 text-center">
      <Badge variant="secondary" className="gap-1.5">
        <Sparkles size={12} strokeWidth={2} data-icon="inline-start" />
        Registry export is live
      </Badge>
      <h1 className="mx-auto mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-balance">
        Turn any theme into an installable package
      </h1>
      <p className="text-muted-foreground mx-auto mt-4 max-w-lg text-pretty">
        Save a theme, hit export, and your team installs it with the shadcn CLI in seconds.
      </p>
      <Button className="mt-7">
        Try the new export
        <ArrowRight size={16} strokeWidth={2} />
      </Button>
    </div>
  );
}
