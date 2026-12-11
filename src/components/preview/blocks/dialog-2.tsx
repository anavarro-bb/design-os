import { Button } from "@/components/ui/button";
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function Dialog2() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-xs">
        <Dialog>
          <DialogTrigger render={<Button className="w-full">New project</Button>} />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create project</DialogTitle>
              <DialogDescription>Name your project to start a new design system.</DialogDescription>
            </DialogHeader>
            <Field>
              <FieldLabel htmlFor="dialog2-name">Project name</FieldLabel>
              <Input id="dialog2-name" placeholder="Orbital design system" />
            </Field>
            <DialogFooter>
              <DialogClose render={<Button variant="outline">Cancel</Button>} />
              <DialogClose render={<Button>Create</Button>} />
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
