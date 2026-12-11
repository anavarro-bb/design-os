import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const INCLUDED = ["Token editor", "ProBlocks library", "Registry export"];

export default function CtaSection2() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto grid max-w-4xl items-center gap-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-balance">
            Move from token to production in one afternoon
          </h2>
          <p className="text-muted-foreground mt-3 text-pretty">
            Start from a shadcn style, adjust every variable, and export a registry your team
            can install directly.
          </p>
          <div className="mt-6 flex gap-3">
            <Button>
              Start building
              <ArrowRight size={16} strokeWidth={2} />
            </Button>
            <Button variant="outline">Talk to sales</Button>
          </div>
        </div>
        <Card>
          <CardContent className="space-y-3">
            <p className="text-sm font-medium">Included on Pro</p>
            <ul className="space-y-2 text-sm">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check size={16} strokeWidth={2} className="text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
