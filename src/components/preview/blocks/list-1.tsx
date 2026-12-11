import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";

const PEOPLE = [
  { name: "Iris Novak", role: "Design systems lead" },
  { name: "Marcus Webb", role: "Frontend engineer" },
  { name: "Soo-ah Lim", role: "Product designer" },
];

export default function List1() {
  return (
    <div className="px-6 py-10">
      <ItemGroup className="mx-auto max-w-sm">
        {PEOPLE.map((p) => (
          <Item key={p.name} variant="outline" size="sm">
            <ItemMedia variant="image">
              <Avatar size="sm">
                <AvatarFallback>{p.name[0]}</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{p.name}</ItemTitle>
              <ItemDescription>{p.role}</ItemDescription>
            </ItemContent>
          </Item>
        ))}
      </ItemGroup>
    </div>
  );
}
