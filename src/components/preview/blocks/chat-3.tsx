"use client";

import { ArrowUp, Sparkles } from "lucide-react";
import {
  MessageScroller, MessageScrollerButton, MessageScrollerContent, MessageScrollerItem,
  MessageScrollerProvider, MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";

const TURNS = [
  "Set the spacing scale to a 4px base.",
  "Done. Spacing tokens now step 4, 8, 12, 16, 24, 32.",
  "Apply that to the pricing block too.",
  "Pricing card paddings updated to the new scale.",
];

export default function Chat3() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto flex max-w-md flex-col overflow-hidden rounded-xl border">
        <div className="flex items-center gap-2 border-b px-4 py-2.5">
          <Sparkles size={14} strokeWidth={1.75} className="text-primary" />
          <p className="text-sm font-medium">Design agent</p>
        </div>
        <MessageScrollerProvider>
          <MessageScroller className="h-48">
            <MessageScrollerViewport>
              <MessageScrollerContent className="flex flex-col gap-2 p-3">
                {TURNS.map((text, i) => (
                  <MessageScrollerItem key={text}>
                    <Bubble variant={i % 2 === 0 ? "muted" : "default"} align={i % 2 === 0 ? "start" : "end"}>
                      <BubbleContent>{text}</BubbleContent>
                    </Bubble>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
        <div className="border-t p-2">
          <InputGroup>
            <InputGroupInput placeholder="Ask the design agent..." />
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="icon-xs" aria-label="Send">
                <ArrowUp />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </div>
      </div>
    </div>
  );
}
