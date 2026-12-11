import { Download, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item";

const BLOCKS = [
  { name: "Hero section", desc: "Marketing, 3 variants" },
  { name: "Pricing table", desc: "Marketing, 2 variants" },
];

export default function List3() {
  return (
    <div className="px-6 py-10">
      <ItemGroup className="mx-auto max-w-md">
        {BLOCKS.map((b) => (
          <Item key={b.name} variant="outline">
            <ItemContent>
              <ItemTitle>{b.name}</ItemTitle>
              <ItemDescription>{b.desc}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="ghost" size="icon-sm" aria-label="Edit">
                <Pencil size={14} strokeWidth={1.75} />
              </Button>
              <Button variant="ghost" size="icon-sm" aria-label="Download">
                <Download size={14} strokeWidth={1.75} />
              </Button>
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
    </div>
  );
}
