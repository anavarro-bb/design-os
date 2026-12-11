"use client";

import { useDemoProp } from "@/lib/demo-props";
import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function TooltipDemo() {
  const side = useDemoProp<"top" | "right" | "bottom" | "left">("tooltip", "side", "top");

  return (
    <VariantGrid>
      <VariantRow title="On a button">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline">Get code</Button>} />
            <TooltipContent side={side}>Copy the registry JSON</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </VariantRow>
      <VariantRow title="On an icon button">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button variant="ghost" size="icon-sm" aria-label="Info">
                  <Info size={16} />
                </Button>
              }
            />
            <TooltipContent>32 light tokens, 32 dark tokens</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </VariantRow>
      <VariantRow title="With shortcut">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline">Save</Button>} />
            <TooltipContent>
              Save the system
              <KbdGroup>
                <Kbd>⌘</Kbd>
                <Kbd>S</Kbd>
              </KbdGroup>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </VariantRow>
      <VariantRow title="In context">
        <TooltipProvider>
          <div className="flex items-center gap-1.5 rounded-lg border p-2 text-sm">
            <span>Primary color</span>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button variant="ghost" size="icon-sm" aria-label="More info">
                    <Info size={16} />
                  </Button>
                }
              />
              <TooltipContent>Drives buttons, links and focus rings</TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </VariantRow>
    </VariantGrid>
  );
}
