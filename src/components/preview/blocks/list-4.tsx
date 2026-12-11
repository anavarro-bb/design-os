import { Item, ItemContent, ItemDescription, ItemGroup, ItemSeparator, ItemTitle } from "@/components/ui/item";

const CHANGES = [
  { title: "Renamed --brand to --primary", desc: "Affects 42 components" },
  { title: "Added Combobox component", desc: "New in v4.2.0" },
  { title: "Fixed focus ring on dark badges", desc: "Patch, v4.1.3" },
];

export default function List4() {
  return (
    <div className="px-6 py-10">
      <ItemGroup className="mx-auto max-w-md">
        {CHANGES.map((c, i) => (
          <div key={c.title}>
            <Item size="sm">
              <ItemContent>
                <ItemTitle className="font-normal">{c.title}</ItemTitle>
                <ItemDescription>{c.desc}</ItemDescription>
              </ItemContent>
            </Item>
            {i < CHANGES.length - 1 && <ItemSeparator />}
          </div>
        ))}
      </ItemGroup>
    </div>
  );
}
