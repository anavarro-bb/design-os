import { Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger,
} from "@/components/ui/popover";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function PopoverDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Default">
        <Popover>
          <PopoverTrigger render={<Button variant="outline">Radius</Button>} />
          <PopoverContent className="w-72">
            <PopoverHeader>
              <PopoverTitle>Radius</PopoverTitle>
              <PopoverDescription>
                One value drives sm, md, lg, xl and the pill radius.
              </PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
      </VariantRow>
      <VariantRow title="Simple content">
        <Popover>
          <PopoverTrigger render={<Button variant="outline">Share</Button>} />
          <PopoverContent className="w-64">
            32 light tokens, 32 dark tokens, 1 override.
          </PopoverContent>
        </Popover>
      </VariantRow>
      <VariantRow title="In context">
        <div className="flex items-center gap-2 rounded-lg border p-2">
          <span className="text-sm">Button component</span>
          <Popover>
            <PopoverTrigger
              render={
                <Button variant="ghost" size="icon-sm" aria-label="Component settings">
                  <Settings2 />
                </Button>
              }
            />
            <PopoverContent className="w-64">
              <PopoverHeader>
                <PopoverTitle>Button</PopoverTitle>
                <PopoverDescription>6 variants, 4 sizes, 2 states.</PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
