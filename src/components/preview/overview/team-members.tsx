import { UserPlus } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Item, ItemActions, ItemContent, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";

const MEMBERS = [
  { name: "Priya Anand", initials: "PA", role: "Owner" },
  { name: "Marcus Webb", initials: "MW", role: "Admin" },
  { name: "Sofia Reyes", initials: "SR", role: "Editor" },
  { name: "Daniel Okafor", initials: "DO", role: "Viewer" },
];

export function TeamMembers() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Members</CardTitle>
        <CardDescription>Who has access to this workspace.</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm">
            <UserPlus /> Invite
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ItemGroup>
          {MEMBERS.map((m) => (
            <Item key={m.name}>
              <ItemMedia>
                <Avatar>
                  <AvatarFallback>{m.initials}</AvatarFallback>
                </Avatar>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{m.name}</ItemTitle>
              </ItemContent>
              <ItemActions>
                <Badge variant={m.role === "Owner" ? "default" : "outline"}>{m.role}</Badge>
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </CardContent>
    </Card>
  );
}
