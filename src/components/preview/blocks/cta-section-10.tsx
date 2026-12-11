import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CtaSection10() {
  return (
    <div className="bg-primary text-primary-foreground px-6 py-16 text-center">
      <h2 className="mx-auto max-w-lg text-3xl font-semibold tracking-tight text-balance">
        One source of truth for every surface you ship
      </h2>
      <p className="mx-auto mt-3 max-w-md text-pretty opacity-80">
        Change a token in the editor and watch docs, app and marketing site follow.
      </p>
      <Button variant="secondary" className="mt-6">
        Open the editor
        <ArrowRight size={16} strokeWidth={2} />
      </Button>
    </div>
  );
}
