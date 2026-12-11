import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection6() {
  return (
    <div className="px-6 py-24 text-center">
      <p className="text-primary text-sm font-medium tracking-wide uppercase">Design systems, shipped</p>
      <h1 className="mx-auto mt-3 max-w-3xl text-5xl font-semibold tracking-tight text-balance">
        A registry your whole team can install from
      </h1>
      <p className="text-muted-foreground mx-auto mt-5 max-w-lg text-pretty">
        Tokens, primitives and blocks live in one place. Publish once, consume everywhere with the
        shadcn CLI.
      </p>
      <div className="mt-8 flex justify-center">
        <Button size="lg">
          Create your registry
          <ArrowRight size={16} strokeWidth={2} />
        </Button>
      </div>
    </div>
  );
}
