import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";

const TEAM = [
  { name: "Iris Novak", role: "Design systems lead" },
  { name: "Marcus Webb", role: "Frontend engineer" },
  { name: "Tariq Osei", role: "Design engineer" },
];

export default function TeamSection3() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight">The team</h2>
        <ItemGroup className="mt-6">
          {TEAM.map((p) => (
            <Item key={p.name} variant="outline">
              <ItemMedia>
                <Avatar>
                  <AvatarFallback>{p.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
                </Avatar>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{p.name}</ItemTitle>
                <ItemDescription>{p.role}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <span className="text-muted-foreground text-xs">Valencia</span>
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </div>
    </div>
  );
}
