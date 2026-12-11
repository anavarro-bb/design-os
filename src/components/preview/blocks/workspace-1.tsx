import { Plus } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { Item, ItemContent, ItemGroup, ItemTitle } from "@/components/ui/item";

const THREADS = [
  { name: "Dark theme pass", active: true },
  { name: "Pricing block v2", active: false },
  { name: "Registry export", active: false },
];

export default function Workspace1() {
  return (
    <div className="grid h-[22rem] grid-cols-[180px_1fr_200px] overflow-hidden rounded-xl border">
      <div className="flex flex-col gap-2 border-r p-2">
        <Button size="sm" variant="outline" className="justify-start gap-1.5">
          <Plus size={14} />
          New thread
        </Button>
        <ItemGroup className="gap-1">
          {THREADS.map((thread) => (
            <Item key={thread.name} size="xs" variant={thread.active ? "muted" : "default"}>
              <ItemContent>
                <ItemTitle className="text-xs font-normal">{thread.name}</ItemTitle>
              </ItemContent>
            </Item>
          ))}
        </ItemGroup>
      </div>
      <div className="flex flex-col justify-end p-3">
        <BubbleGroup className="gap-2">
          <Bubble variant="muted" align="start">
            <BubbleContent>Switch the dark surface to a cooler gray.</BubbleContent>
          </Bubble>
          <Bubble align="end">
            <BubbleContent>Done — `--background` is now zinc-950 in dark mode.</BubbleContent>
          </Bubble>
        </BubbleGroup>
      </div>
      <div className="border-l p-3">
        <p className="mb-2 text-xs font-medium">Context</p>
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="outline">tokens.css</Badge>
          <Badge variant="outline">theme.ts</Badge>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <Avatar size="sm">
            <AvatarFallback>DS</AvatarFallback>
          </Avatar>
          <p className="text-muted-foreground text-xs">Design agent</p>
        </div>
      </div>
    </div>
  );
}
