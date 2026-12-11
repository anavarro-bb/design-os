"use client";

import { useDemoProp } from "@/lib/demo-props";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader,
  DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function DialogDemo() {
  const closeButton = useDemoProp("dialog", "showCloseButton", true);

  return (
    <VariantGrid>
      <VariantRow title="Default">
        <Dialog>
          <DialogTrigger render={<Button variant="outline">Open dialog</Button>} />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Release notes</DialogTitle>
              <DialogDescription>Read what shipped before you update the registry.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button>Close</Button>} />
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </VariantRow>
      <VariantRow title="Form dialog">
        <Dialog>
          <DialogTrigger render={<Button variant="outline">Duplicate system</Button>} />
          <DialogContent showCloseButton={closeButton}>
            <DialogHeader>
              <DialogTitle>Duplicate system</DialogTitle>
              <DialogDescription>
                The copy starts with the same tokens, variants and custom components.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-2">
              <Label htmlFor="copy-name">Name</Label>
              <Input id="copy-name" defaultValue="Acme copy" />
            </div>
            <DialogFooter>
              <DialogClose render={<Button variant="outline">Cancel</Button>} />
              <Button>Duplicate</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </VariantRow>
      <VariantRow title="Destructive confirmation">
        <Dialog>
          <DialogTrigger render={<Button variant="destructive">Delete system</Button>} />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete Acme?</DialogTitle>
              <DialogDescription>
                This removes the system and every registry entry built on it. This can&apos;t be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button variant="outline">Cancel</Button>} />
              <Button variant="destructive">Delete</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </VariantRow>
      <VariantRow title="Without close button">
        <Dialog>
          <DialogTrigger render={<Button variant="outline">View changelog</Button>} />
          <DialogContent showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>What&apos;s new</DialogTitle>
              <DialogDescription>v2.4 adds the destructive Code Block variant.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button>Got it</Button>} />
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </VariantRow>
      <VariantRow title="In context">
        <div className="flex w-full max-w-sm items-center justify-between rounded-lg border p-3">
          <div>
            <p className="text-sm font-medium">Primary token</p>
            <p className="text-muted-foreground text-xs">oklch(55% 0.2 260)</p>
          </div>
          <Dialog>
            <DialogTrigger
              render={
                <Button size="sm" variant="outline">
                  Rename
                </Button>
              }
            />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Rename token</DialogTitle>
                <DialogDescription>
                  Renaming updates every component that references --primary.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-2">
                <Label htmlFor="token-name">Token name</Label>
                <Input id="token-name" defaultValue="--primary" />
              </div>
              <DialogFooter>
                <DialogClose render={<Button variant="outline">Cancel</Button>} />
                <Button>Save</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
