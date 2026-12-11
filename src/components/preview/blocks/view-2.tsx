import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Item, ItemContent, ItemGroup, ItemTitle } from "@/components/ui/item";

const COLUMNS = [
  { title: "To do", cards: [{ name: "Audit focus rings", owner: "MW" }, { name: "Ship Combobox", owner: "SL" }] },
  { title: "In progress", cards: [{ name: "Dark mode tokens", owner: "IN" }] },
  { title: "Done", cards: [{ name: "Button variants", owner: "IN" }, { name: "Badge sizes", owner: "MW" }] },
];

export default function View2() {
  return (
    <div className="px-6 py-10">
      <div className="grid gap-4 md:grid-cols-3">
        {COLUMNS.map((col) => (
          <div key={col.title} className="bg-muted/40 rounded-xl border p-3">
            <div className="flex items-center justify-between px-1 pb-2">
              <p className="text-sm font-medium">{col.title}</p>
              <Badge variant="outline">{col.cards.length}</Badge>
            </div>
            <ItemGroup className="gap-2">
              {col.cards.map((card) => (
                <Item key={card.name} variant="outline" size="sm" className="bg-background">
                  <ItemContent>
                    <ItemTitle className="font-normal">{card.name}</ItemTitle>
                  </ItemContent>
                  <Avatar size="sm">
                    <AvatarFallback>{card.owner}</AvatarFallback>
                  </Avatar>
                </Item>
              ))}
            </ItemGroup>
          </div>
        ))}
      </div>
    </div>
  );
}
