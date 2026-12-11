import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function Hero1() {
  return (
    <div className="px-6 py-20 text-center">
      <Badge variant="secondary">Beta</Badge>
      <h1 className="mx-auto mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-balance">
        Pick a shadcn style, adjust every token, export a living registry
      </h1>
      <p className="text-muted-foreground mx-auto mt-4 max-w-xl text-pretty">
        One system drives your components, blocks and docs. Change a token and watch every
        surface follow.
      </p>
      <div className="mt-7 flex justify-center gap-3">
        <Button>
          Start free
          <ArrowRight size={16} strokeWidth={2} />
        </Button>
        <Button variant="outline">See the registry</Button>
      </div>
    </div>
  );
}
