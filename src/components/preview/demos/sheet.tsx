"use client";

import { useDemoProp } from "@/lib/demo-props";
import { Button } from "@/components/ui/button";
import {
  Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function SheetDemo() {
  const closeButton = useDemoProp("sheet", "showCloseButton", true);
  const side = useDemoProp<"top" | "right" | "bottom" | "left">("sheet", "side", "right");

  return (
    <VariantGrid>
      <VariantRow title="Right side">
        <Sheet>
          <SheetTrigger render={<Button variant="outline">Open inspector</Button>} />
          <SheetContent showCloseButton={closeButton} side={side}>
            <SheetHeader>
              <SheetTitle>Inspector</SheetTitle>
              <SheetDescription>Everything about the selected layer.</SheetDescription>
            </SheetHeader>
            <SheetFooter>
              <SheetClose render={<Button variant="outline">Close</Button>} />
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </VariantRow>
      <VariantRow title="Left side">
        <Sheet>
          <SheetTrigger render={<Button variant="outline">Open navigation</Button>} />
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>Components</SheetTitle>
              <SheetDescription>Browse the full registry.</SheetDescription>
            </SheetHeader>
            <SheetFooter>
              <SheetClose render={<Button variant="outline">Close</Button>} />
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </VariantRow>
      <VariantRow title="Bottom">
        <Sheet>
          <SheetTrigger render={<Button variant="outline">Show changelog</Button>} />
          <SheetContent side="bottom">
            <SheetHeader>
              <SheetTitle>What changed</SheetTitle>
              <SheetDescription>Radius updated to 0.625rem on every size.</SheetDescription>
            </SheetHeader>
            <SheetFooter>
              <SheetClose render={<Button variant="outline">Dismiss</Button>} />
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </VariantRow>
      <VariantRow title="In context">
        <div className="flex w-full max-w-md items-center justify-between rounded-lg border p-2">
          <span className="text-sm">button.tsx</span>
          <Sheet>
            <SheetTrigger render={<Button variant="ghost" size="sm">Settings</Button>} />
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Button settings</SheetTitle>
                <SheetDescription>6 variants, 4 sizes.</SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
