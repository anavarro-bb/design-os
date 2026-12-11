import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Item, ItemContent, ItemGroup, ItemTitle } from "@/components/ui/item";
import { Separator } from "@/components/ui/separator";

const COMPONENTS = [
  { name: "Button", status: "stable" as const },
  { name: "Card", status: "stable" as const },
  { name: "Combobox", status: "beta" as const },
];

export default function View1() {
  return (
    <div className="grid min-h-[20rem] grid-cols-[14rem_1fr]">
      <div className="border-r p-3">
        <ItemGroup className="gap-1">
          {COMPONENTS.map((c, i) => (
            <Item key={c.name} variant={i === 0 ? "muted" : "default"} size="sm">
              <ItemContent>
                <ItemTitle>{c.name}</ItemTitle>
              </ItemContent>
              {c.status === "beta" && <Badge variant="outline">Beta</Badge>}
            </Item>
          ))}
        </ItemGroup>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">Button</h2>
            <p className="text-muted-foreground mt-1 text-sm">Primary action component, six variants.</p>
          </div>
          <Button size="sm">Edit component</Button>
        </div>
        <Separator className="my-4" />
        <p className="text-muted-foreground text-sm">Used in 34 blocks across the registry.</p>
      </div>
    </div>
  );
}
