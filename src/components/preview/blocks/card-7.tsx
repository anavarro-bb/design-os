import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default function Card7() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-xs overflow-hidden">
        <AspectRatio ratio={16 / 9} className="grid place-items-center bg-muted">
          <span className="text-muted-foreground text-sm">Campaign cover</span>
        </AspectRatio>
        <CardContent>
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">Winter launch reel</p>
            <Badge variant="secondary">Draft</Badge>
          </div>
          <p className="text-muted-foreground mt-1 text-sm">42s · exported 3 times</p>
        </CardContent>
      </Card>
    </div>
  );
}
