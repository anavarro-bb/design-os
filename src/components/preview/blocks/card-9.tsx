import { FileText, Folder, Image as ImageIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Item, ItemContent, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";

const FILES = [
  { icon: Folder, name: "Design tokens" },
  { icon: FileText, name: "Component docs" },
  { icon: ImageIcon, name: "Brand assets" },
];

export default function Card9() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-xs">
        <CardContent>
          <ItemGroup>
            {FILES.map((f) => (
              <Item key={f.name} size="sm">
                <ItemMedia variant="icon">
                  <f.icon size={16} strokeWidth={1.75} className="text-muted-foreground" />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{f.name}</ItemTitle>
                </ItemContent>
              </Item>
            ))}
          </ItemGroup>
        </CardContent>
      </Card>
    </div>
  );
}
