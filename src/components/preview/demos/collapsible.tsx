import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronsUpDown } from "lucide-react";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function CollapsibleDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Default open">
        <Collapsible defaultOpen className="w-full max-w-sm space-y-2">
          <CollapsibleTrigger render={<Button variant="outline">Advanced tokens</Button>} />
          <CollapsibleContent className="text-muted-foreground space-y-1 text-sm">
            <p>--chart-1 … --chart-5</p>
            <p>--sidebar, --sidebar-accent</p>
          </CollapsibleContent>
        </Collapsible>
      </VariantRow>
      <VariantRow title="Default closed">
        <Collapsible className="w-full max-w-sm space-y-2">
          <CollapsibleTrigger
            render={
              <Button variant="ghost" className="justify-between">
                Changelog
                <ChevronsUpDown className="text-muted-foreground" />
              </Button>
            }
          />
          <CollapsibleContent className="text-muted-foreground space-y-1 text-sm">
            <p>v2.4 — added the destructive variant to Code Block.</p>
            <p>v2.3 — migrated menus to base-ui.</p>
          </CollapsibleContent>
        </Collapsible>
      </VariantRow>
      <VariantRow title="Disabled">
        <Collapsible disabled className="w-full max-w-sm space-y-2">
          <CollapsibleTrigger render={<Button variant="outline">Locked section</Button>} />
          <CollapsibleContent className="text-muted-foreground text-sm">
            Only editors on the Team plan can expand this section.
          </CollapsibleContent>
        </Collapsible>
      </VariantRow>
      <VariantRow title="In context">
        <div className="w-full max-w-sm rounded-lg border">
          <Collapsible className="divide-border divide-y">
            <div className="flex items-center justify-between p-3">
              <div>
                <p className="text-sm font-medium">Button</p>
                <p className="text-muted-foreground text-xs">6 variants · 4 sizes</p>
              </div>
              <CollapsibleTrigger
                render={<Button variant="ghost" size="icon-sm" aria-label="Toggle component details" />}
              >
                <ChevronsUpDown />
              </CollapsibleTrigger>
            </div>
            <CollapsibleContent className="text-muted-foreground p-3 text-sm">
              Used in 14 blocks. Last edited 2 days ago by the design team.
            </CollapsibleContent>
          </Collapsible>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
