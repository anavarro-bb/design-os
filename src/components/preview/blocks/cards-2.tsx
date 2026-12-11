import { MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function Cards2() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-sm">
        <CardHeader>
          <CardTitle>Q3 migration</CardTitle>
          <CardAction>
            <Button variant="ghost" size="icon-sm" aria-label="More">
              <MoreHorizontal size={16} strokeWidth={1.75} />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground text-sm">Porting 38 legacy components to the new token set.</p>
          <Progress value={64} />
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">64% complete</span>
            <div className="flex -space-x-2">
              <Avatar size="sm" className="ring-2 ring-background">
                <AvatarFallback>IN</AvatarFallback>
              </Avatar>
              <Avatar size="sm" className="ring-2 ring-background">
                <AvatarFallback>MW</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
