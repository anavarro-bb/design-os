import { Badge } from "@/components/ui/badge";
import { Item, ItemContent, ItemGroup, ItemTitle } from "@/components/ui/item";

const COMPONENTS = [
  { name: "Button", status: "Stable" as const },
  { name: "Combobox", status: "Beta" as const },
  { name: "Legacy modal", status: "Deprecated" as const },
];

const VARIANT = { Stable: "secondary", Beta: "outline", Deprecated: "destructive" } as const;

export default function List2() {
  return (
    <div className="px-6 py-10">
      <ItemGroup className="mx-auto max-w-sm">
        {COMPONENTS.map((c) => (
          <Item key={c.name} variant="outline" size="sm">
            <ItemContent>
              <ItemTitle className="font-normal">{c.name}</ItemTitle>
            </ItemContent>
            <Badge variant={VARIANT[c.status]}>{c.status}</Badge>
          </Item>
        ))}
      </ItemGroup>
    </div>
  );
}
