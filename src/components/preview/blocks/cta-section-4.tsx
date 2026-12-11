import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CtaSection4() {
  return (
    <div className="px-6 py-16">
      <div className="bg-muted mx-auto max-w-3xl rounded-2xl px-8 py-12 text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-balance">
          Your tokens, enforced everywhere
        </h2>
        <p className="text-muted-foreground mx-auto mt-3 max-w-md text-pretty">
          Lint color and spacing violations before they reach a pull request, not after.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button>
            Add the linter
            <ArrowRight size={16} strokeWidth={2} />
          </Button>
          <Button variant="outline">See example rules</Button>
        </div>
      </div>
    </div>
  );
}
