import { MousePointerClick, Plus } from "lucide-react";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item";
import { Button } from "@/components/ui/button";

const THREADS = [
  { name: "Onboarding flow copy", updated: "2h ago" },
  { name: "Empty states audit", updated: "Yesterday" },
  { name: "Chart color scale", updated: "2 days ago" },
];

export default function Workspace2() {
  return (
    <div className="grid h-[20rem] grid-cols-[200px_1fr] overflow-hidden rounded-xl border">
      <div className="flex flex-col gap-2 border-r p-2">
        <Button size="sm" variant="outline" className="justify-start gap-1.5">
          <Plus size={14} />
          New thread
        </Button>
        <ItemGroup className="gap-1">
          {THREADS.map((thread) => (
            <Item key={thread.name} size="xs">
              <ItemContent>
                <ItemTitle className="text-xs font-normal">{thread.name}</ItemTitle>
                <ItemDescription className="text-[0.7rem]">{thread.updated}</ItemDescription>
              </ItemContent>
            </Item>
          ))}
        </ItemGroup>
      </div>
      <div className="grid place-items-center p-6">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <MousePointerClick size={18} strokeWidth={1.75} />
            </EmptyMedia>
            <EmptyTitle>Select a conversation</EmptyTitle>
            <EmptyDescription>Pick a thread on the left, or start a new one.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>
    </div>
  );
}
