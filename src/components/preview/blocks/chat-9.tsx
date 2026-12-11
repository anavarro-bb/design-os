import { Minus, Sparkles } from "lucide-react";
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Chat9() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto w-full max-w-xs overflow-hidden rounded-xl border shadow-sm">
        <div className="bg-primary text-primary-foreground flex items-center justify-between px-3 py-2">
          <div className="flex items-center gap-1.5 text-sm font-medium">
            <Sparkles size={14} />
            Design agent
          </div>
          <Button variant="ghost" size="icon-xs" className="text-primary-foreground hover:bg-primary-foreground/10" aria-label="Minimize">
            <Minus size={14} />
          </Button>
        </div>
        <BubbleGroup className="gap-1.5 p-3">
          <Bubble variant="muted" align="start" className="max-w-[85%]">
            <BubbleContent className="text-xs">Hi! Ask me about tokens, components or the registry.</BubbleContent>
          </Bubble>
          <Bubble align="end" className="max-w-[85%]">
            <BubbleContent className="text-xs">What&apos;s the current base radius?</BubbleContent>
          </Bubble>
        </BubbleGroup>
        <div className="flex items-center gap-1.5 border-t p-2">
          <Input placeholder="Message..." className="h-7 text-xs" />
          <Button size="sm" className="h-7">Send</Button>
        </div>
      </div>
    </div>
  );
}
