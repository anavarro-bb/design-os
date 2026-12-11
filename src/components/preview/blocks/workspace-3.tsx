import { History, Layers, Palette, Settings2 } from "lucide-react";
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const RAIL = [
  { icon: Palette, label: "Theme" },
  { icon: Layers, label: "Components" },
  { icon: History, label: "History" },
  { icon: Settings2, label: "Settings" },
];

export default function Workspace3() {
  return (
    <div className="flex h-[20rem] overflow-hidden rounded-xl border">
      <div className="flex flex-col items-center gap-3 border-r px-2 py-3">
        {RAIL.map((item) => (
          <button
            key={item.label}
            aria-label={item.label}
            className="text-muted-foreground hover:bg-muted hover:text-foreground flex size-8 items-center justify-center rounded-lg"
          >
            <item.icon size={16} strokeWidth={1.75} />
          </button>
        ))}
      </div>
      <div className="flex flex-1 flex-col p-3">
        <Tabs defaultValue="thread" className="flex-1">
          <TabsList>
            <TabsTrigger value="thread">Thread</TabsTrigger>
            <TabsTrigger value="sources">Sources</TabsTrigger>
          </TabsList>
          <TabsContent value="thread" className="pt-3">
            <BubbleGroup className="gap-2">
              <Bubble variant="muted" align="start">
                <BubbleContent>Generate a secondary palette from my current accent.</BubbleContent>
              </Bubble>
              <Bubble align="end">
                <BubbleContent>Added `--secondary` and 4 supporting shades in both themes.</BubbleContent>
              </Bubble>
            </BubbleGroup>
          </TabsContent>
          <TabsContent value="sources" className="text-muted-foreground pt-3 text-sm">
            No sources referenced in this thread yet.
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
