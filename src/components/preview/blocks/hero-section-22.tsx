import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function HeroSection22() {
  return (
    <div className="grid gap-10 px-6 py-20 md:grid-cols-[1.4fr_1fr] md:items-end">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight text-balance">
          The registry layer between design and your codebase
        </h1>
        <p className="text-muted-foreground mt-4 max-w-md text-pretty">
          Keep tokens, variants and components versioned together, then push an update everyone
          installs the same way.
        </p>
        <Button className="mt-6">
          Explore the registry
          <ArrowRight size={16} strokeWidth={2} />
        </Button>
      </div>
      <Card>
        <CardContent className="flex flex-col gap-3 p-5">
          <Badge variant="outline" className="w-fit">
            Latest release
          </Badge>
          <p className="text-sm font-medium">v2.4 adds multi-theme registry export</p>
          <p className="text-muted-foreground text-xs">Shipped three days ago</p>
        </CardContent>
      </Card>
    </div>
  );
}
