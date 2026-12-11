import { Button } from "@/components/ui/button";
import {
  Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader,
  DrawerTitle, DrawerTrigger,
} from "@/components/ui/drawer";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function DrawerDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Bottom drawer">
        <Drawer>
          <DrawerTrigger render={<Button variant="outline">Open export</Button>} />
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Export registry</DrawerTitle>
              <DrawerDescription>
                Copy the registry JSON, or install it with the shadcn CLI.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <Button>Copy JSON</Button>
              <DrawerClose render={<Button variant="outline">Close</Button>} />
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </VariantRow>
      <VariantRow title="Side drawers">
        <Drawer swipeDirection="right">
          <DrawerTrigger render={<Button variant="outline">Open inspector</Button>} />
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Inspector</DrawerTitle>
              <DrawerDescription>Edit props, variants and bound tokens.</DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose render={<Button variant="outline">Close</Button>} />
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
        <Drawer swipeDirection="left">
          <DrawerTrigger render={<Button variant="outline">Open layers</Button>} />
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Layers</DrawerTitle>
              <DrawerDescription>Button, Card, Badge, Dialog.</DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose render={<Button variant="outline">Close</Button>} />
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </VariantRow>
      <VariantRow title="With swipe handle">
        <Drawer showSwipeHandle>
          <DrawerTrigger render={<Button variant="outline">Open filters</Button>} />
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Filter components</DrawerTitle>
              <DrawerDescription>Swipe down to dismiss.</DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <Button>Apply filters</Button>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </VariantRow>
      <VariantRow title="In context">
        <div className="flex w-full max-w-sm items-center justify-between rounded-lg border p-3">
          <p className="text-sm">42 components · 3 blocks</p>
          <Drawer showSwipeHandle>
            <DrawerTrigger render={<Button size="sm" variant="outline">Filters</Button>} />
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Filter by status</DrawerTitle>
                <DrawerDescription>Published, draft, or needs review.</DrawerDescription>
              </DrawerHeader>
              <DrawerFooter>
                <Button>Apply</Button>
                <DrawerClose render={<Button variant="outline">Reset</Button>} />
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
