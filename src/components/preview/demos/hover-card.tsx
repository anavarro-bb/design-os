import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function HoverCardDemo() {
  return (
    <VariantGrid>
      <VariantRow title="On a link">
        <HoverCard>
          <HoverCardTrigger render={<Button variant="link">@shadcn</Button>} />
          <HoverCardContent className="w-72 text-sm">
            The registry this system is built on. Components are copied into your project, so
            every token override stays yours.
          </HoverCardContent>
        </HoverCard>
      </VariantRow>
      <VariantRow title="Side">
        <HoverCard>
          <HoverCardTrigger render={<Button variant="outline">Top</Button>} />
          <HoverCardContent side="top" className="text-sm">
            Opens above the trigger when there is room.
          </HoverCardContent>
        </HoverCard>
        <HoverCard>
          <HoverCardTrigger render={<Button variant="outline">Right</Button>} />
          <HoverCardContent side="right" className="text-sm">
            Opens to the right, useful inside a left-rail list.
          </HoverCardContent>
        </HoverCard>
      </VariantRow>
      <VariantRow title="On an avatar">
        <HoverCard>
          <HoverCardTrigger
            render={
              <button type="button" className="cursor-default rounded-full">
                <Avatar>
                  <AvatarFallback>AN</AvatarFallback>
                </Avatar>
              </button>
            }
          />
          <HoverCardContent className="text-sm">
            <div className="flex flex-col gap-1">
              <span className="font-medium">Jane Doe</span>
              <span className="text-muted-foreground">Last edited the Badge token set.</span>
            </div>
          </HoverCardContent>
        </HoverCard>
      </VariantRow>
      <VariantRow title="In context">
        <div className="flex items-center gap-2 rounded-lg border px-3 py-2">
          <span className="font-mono text-sm">color-primary</span>
          <HoverCard>
            <HoverCardTrigger
              render={
                <button type="button" className="cursor-default">
                  <Badge variant="outline">indigo-600</Badge>
                </button>
              }
            />
            <HoverCardContent className="text-sm">
              <div className="flex items-center gap-2">
                <span className="size-6 rounded bg-indigo-600" />
                <div className="flex flex-col">
                  <span className="font-medium">#4f46e5</span>
                  <span className="text-muted-foreground">Used in 12 components.</span>
                </div>
              </div>
            </HoverCardContent>
          </HoverCard>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
