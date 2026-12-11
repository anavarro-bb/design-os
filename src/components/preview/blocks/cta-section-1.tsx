import { ArrowRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function CtaSection1() {
  return (
    <div className="px-6 py-16 text-center">
      <Badge variant="secondary">
        <Sparkles size={12} strokeWidth={2} />
        New registry format
      </Badge>
      <h2 className="mx-auto mt-4 max-w-xl text-3xl font-semibold tracking-tight text-balance">
        Ship your design system as a living registry
      </h2>
      <p className="text-muted-foreground mx-auto mt-3 max-w-md text-pretty">
        Tokens, components and blocks, versioned together and installable with one command.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Button>
          Create a system
          <ArrowRight size={16} strokeWidth={2} />
        </Button>
        <Button variant="outline">View the docs</Button>
      </div>
    </div>
  );
}
