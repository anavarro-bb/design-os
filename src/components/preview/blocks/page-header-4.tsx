import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function PageHeader4() {
  return (
    <div className="bg-background px-6 py-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold tracking-tight">Nova</h1>
          <Badge variant="secondary">Draft</Badge>
        </div>
        <div className="flex items-center gap-3">
          <AvatarGroup>
            <Avatar size="sm">
              <AvatarFallback>IN</AvatarFallback>
            </Avatar>
            <Avatar size="sm">
              <AvatarFallback>MW</AvatarFallback>
            </Avatar>
          </AvatarGroup>
          <Button variant="outline" size="sm">
            Invite
          </Button>
          <Button size="sm">Publish</Button>
        </div>
      </div>
      <p className="text-muted-foreground mt-2 max-w-lg text-sm">
        Last published 3 days ago. Two editors have unsaved token changes.
      </p>
    </div>
  );
}
