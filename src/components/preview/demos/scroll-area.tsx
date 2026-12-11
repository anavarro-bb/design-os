import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { VariantGrid, VariantRow } from "../variant-grid";

const TOKENS = [
  "--background", "--foreground", "--card", "--card-foreground", "--popover",
  "--popover-foreground", "--primary", "--primary-foreground", "--secondary",
  "--secondary-foreground", "--muted", "--muted-foreground", "--accent",
  "--accent-foreground", "--destructive", "--border", "--input", "--ring",
];

const COMPONENTS = [
  "Accordion", "Alert", "Avatar", "Badge", "Button", "Calendar", "Card", "Checkbox",
  "Dialog", "Dropdown Menu", "Input", "Kbd", "Label", "Menubar", "Navigation Menu",
  "Pagination", "Popover", "Progress", "Radio Group", "Select", "Separator", "Sheet",
  "Sidebar", "Slider", "Switch", "Table", "Tabs", "Textarea", "Toggle", "Tooltip",
];

export default function ScrollAreaDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Vertical">
        <ScrollArea className="h-56 w-72 rounded-lg border">
          <div className="p-4 font-mono text-sm">
            {TOKENS.map((t) => (
              <div key={t}>
                <div className="py-1.5">{t}</div>
                <Separator />
              </div>
            ))}
          </div>
        </ScrollArea>
      </VariantRow>
      <VariantRow title="Horizontal">
        <ScrollArea className="w-full max-w-md rounded-lg border">
          <div className="flex gap-2 p-4">
            {COMPONENTS.slice(0, 12).map((name) => (
              <div
                key={name}
                className="shrink-0 rounded-md border bg-muted/40 px-3 py-1.5 text-sm whitespace-nowrap"
              >
                {name}
              </div>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </VariantRow>
      <VariantRow title="In context">
        <div className="w-56 overflow-hidden rounded-lg border">
          <div className="border-b px-3 py-2 text-xs font-medium text-muted-foreground">
            All components ({COMPONENTS.length})
          </div>
          <ScrollArea className="h-56">
            <div className="flex flex-col p-1 text-sm">
              {COMPONENTS.map((name) => (
                <div key={name} className="rounded-md px-2 py-1.5 hover:bg-muted/50">
                  {name}
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
