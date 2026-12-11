import { ArrowRight, Boxes } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function CtaSection9() {
  return (
    <div className="px-6 py-16">
      <Card className="mx-auto max-w-xl">
        <CardContent className="flex flex-col items-center gap-3 py-8 text-center">
          <div className="bg-primary/10 text-primary grid size-11 place-items-center rounded-xl">
            <Boxes size={20} strokeWidth={1.75} />
          </div>
          <h2 className="text-2xl font-semibold tracking-tight">Bring your own component</h2>
          <p className="text-muted-foreground max-w-sm text-sm text-pretty">
            Drop a custom component into any style and it inherits your tokens automatically.
          </p>
          <Button>
            Add a component
            <ArrowRight size={16} strokeWidth={2} />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
