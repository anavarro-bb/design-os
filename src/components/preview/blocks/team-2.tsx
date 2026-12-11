import { Badge } from "@/components/ui/badge";
import { Item, ItemActions, ItemContent, ItemGroup, ItemMedia, ItemSeparator, ItemTitle, ItemDescription } from "@/components/ui/item";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const TEAM = [
  { name: "Iris Novak", role: "iris@acme.systems", tag: "Owner" },
  { name: "Marcus Webb", role: "marcus@acme.systems", tag: "Admin" },
  { name: "Soo-ah Lim", role: "sooah@acme.systems", tag: "Member" },
];

export default function Team2() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-lg">
        <h2 className="text-lg font-medium">Team members</h2>
        <ItemGroup className="mt-4">
          {TEAM.map((p, i) => (
            <div key={p.name}>
              {i > 0 && <ItemSeparator />}
              <Item variant="outline">
                <ItemMedia variant="image">
                  <Avatar>
                    <AvatarFallback>{p.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
                  </Avatar>
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{p.name}</ItemTitle>
                  <ItemDescription>{p.role}</ItemDescription>
                </ItemContent>
                <ItemActions>
                  <Badge variant="secondary">{p.tag}</Badge>
                </ItemActions>
              </Item>
            </div>
          ))}
        </ItemGroup>
      </div>
    </div>
  );
}
