import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function HeroSection20() {
  return (
    <div className="px-6 py-20 text-center">
      <h1 className="mx-auto max-w-xl text-4xl font-semibold tracking-tight text-balance">
        One plan, every token and component included
      </h1>
      <p className="text-muted-foreground mx-auto mt-4 max-w-md text-pretty">
        No per-seat pricing on the design-system layer. Install the registry on as many projects
        as you ship.
      </p>
      <Card className="mx-auto mt-7 max-w-xs">
        <CardContent className="flex items-center justify-between p-5">
          <div className="text-left">
            <p className="text-2xl font-semibold tracking-tight">$29/mo</p>
            <p className="text-muted-foreground text-xs">billed annually</p>
          </div>
          <Badge variant="secondary">Unlimited seats</Badge>
        </CardContent>
      </Card>
      <Button className="mt-6">
        Start your plan
        <ArrowRight size={16} strokeWidth={2} />
      </Button>
    </div>
  );
}
