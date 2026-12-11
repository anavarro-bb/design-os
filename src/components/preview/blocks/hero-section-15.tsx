import { ArrowRight, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection15() {
  return (
    <div className="px-6 py-20 text-center">
      <h1 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight text-balance">
        Build the design system, then hand it off
      </h1>
      <p className="text-muted-foreground mx-auto mt-4 max-w-lg text-pretty">
        Configure tokens visually, preview every component, and export a registry engineering can
        install without a design hand-off meeting.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button size="lg">
          Start free
          <ArrowRight size={16} strokeWidth={2} />
        </Button>
        <Button size="lg" variant="outline">
          <PlayCircle size={16} strokeWidth={1.75} />
          Watch demo
        </Button>
      </div>
      <p className="text-muted-foreground mt-4 text-xs">No credit card required · cancel anytime</p>
    </div>
  );
}
