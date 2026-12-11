import { Quote } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

export default function FeatureSection18() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-4xl items-center gap-10 sm:grid-cols-2">
        <Card>
          <CardContent className="space-y-4">
            <Quote size={22} className="text-muted-foreground" />
            <p className="text-sm text-pretty">
              We deleted our entire internal component library the week we switched. The registry
              covers more ground and stays in sync without a maintainer.
            </p>
            <div className="flex items-center gap-2.5">
              <Avatar size="sm">
                <AvatarFallback>RK</AvatarFallback>
              </Avatar>
              <div className="text-sm">
                <p className="font-medium">Rhea Kapoor</p>
                <p className="text-muted-foreground text-xs">Design lead, Fieldnote</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <div>
          <p className="text-muted-foreground text-sm font-medium">Why teams migrate</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-balance">
            Less to maintain, more to build with
          </h2>
          <p className="text-muted-foreground mt-3 text-sm">
            Teams that adopt the registry stop writing one-off components and start composing
            from a shared, versioned source instead.
          </p>
        </div>
      </div>
    </div>
  );
}
