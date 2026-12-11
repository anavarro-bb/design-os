"use client";

import {
  MessageScroller, MessageScrollerButton, MessageScrollerContent, MessageScrollerItem,
  MessageScrollerProvider, MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Input } from "@/components/ui/input";
import { VariantGrid, VariantRow } from "../variant-grid";

const TURNS = [
  "Set the radius to 0.625rem.",
  "Done. Radius applies to sm, md, lg and xl.",
  "Make the primary button darker in dark mode.",
  "Updated --primary for dark. 1 dark token overridden.",
  "Export the registry.",
  "registry.json is ready to copy.",
];

export default function MessageScrollerDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Pinned to bottom">
        <MessageScrollerProvider>
          <MessageScroller className="h-56 w-full max-w-md rounded-lg border">
            <MessageScrollerViewport>
              <MessageScrollerContent className="flex flex-col gap-2 p-3">
                {TURNS.map((text, i) => (
                  <MessageScrollerItem key={text}>
                    <Bubble variant={i % 2 === 0 ? "default" : "muted"}>
                      <BubbleContent>{text}</BubbleContent>
                    </Bubble>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      </VariantRow>
      <VariantRow title="Scroll to start">
        <MessageScrollerProvider>
          <MessageScroller className="h-48 w-full max-w-md rounded-lg border">
            <MessageScrollerViewport>
              <MessageScrollerContent className="flex flex-col gap-2 p-3">
                {TURNS.map((text, i) => (
                  <MessageScrollerItem key={text}>
                    <Bubble variant={i % 2 === 0 ? "default" : "muted"}>
                      <BubbleContent>{text}</BubbleContent>
                    </Bubble>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton direction="start" />
          </MessageScroller>
        </MessageScrollerProvider>
      </VariantRow>
      <VariantRow title="In context">
        <div className="w-full max-w-md overflow-hidden rounded-lg border">
          <div className="border-b px-3 py-2 text-sm font-medium">Design agent</div>
          <MessageScrollerProvider>
            <MessageScroller className="h-44">
              <MessageScrollerViewport>
                <MessageScrollerContent className="flex flex-col gap-2 p-3">
                  {TURNS.slice(0, 4).map((text, i) => (
                    <MessageScrollerItem key={text}>
                      <Bubble variant={i % 2 === 0 ? "default" : "muted"}>
                        <BubbleContent>{text}</BubbleContent>
                      </Bubble>
                    </MessageScrollerItem>
                  ))}
                </MessageScrollerContent>
              </MessageScrollerViewport>
              <MessageScrollerButton />
            </MessageScroller>
          </MessageScrollerProvider>
          <div className="flex items-center gap-2 border-t p-2">
            <Input placeholder="Ask the agent..." className="h-8" />
          </div>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
