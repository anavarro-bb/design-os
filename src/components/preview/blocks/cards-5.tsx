import { ChevronRight, FileText, Folder, Image as ImageIcon } from "lucide-react";
import {
  Item, ItemContent, ItemGroup, ItemMedia, ItemSeparator, ItemTitle,
} from "@/components/ui/item";

const FILES = [
  { icon: Folder, name: "Design tokens", meta: "42 files" },
  { icon: FileText, name: "Component docs", meta: "18 pages" },
  { icon: ImageIcon, name: "Brand assets", meta: "7 exports" },
];

export default function Cards5() {
  return (
    <div className="px-6 py-10">
      <ItemGroup className="mx-auto max-w-md rounded-xl border">
        {FILES.map((f, i) => (
          <div key={f.name}>
            <Item size="sm" className="border-0 px-3">
              <ItemMedia>
                <div className="bg-muted text-muted-foreground grid size-8 place-items-center rounded-md">
                  <f.icon size={15} strokeWidth={1.75} />
                </div>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{f.name}</ItemTitle>
                <p className="text-muted-foreground text-xs">{f.meta}</p>
              </ItemContent>
              <ChevronRight size={16} strokeWidth={1.75} className="text-muted-foreground" />
            </Item>
            {i < FILES.length - 1 && <ItemSeparator className="my-0" />}
          </div>
        ))}
      </ItemGroup>
    </div>
  );
}
