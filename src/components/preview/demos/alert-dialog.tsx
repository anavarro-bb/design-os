import { Settings2, Trash2 } from "lucide-react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogMedia,
  AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function AlertDialogDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Destructive confirmation">
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="destructive">Delete system</Button>} />
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete this design system?</AlertDialogTitle>
              <AlertDialogDescription>
                Every token override, variant and custom component in it is removed. This cannot
                be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction>Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </VariantRow>
      <VariantRow title="Small, with media">
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="outline">Remove collaborator</Button>} />
          <AlertDialogContent size="sm">
            <AlertDialogHeader>
              <AlertDialogMedia>
                <Trash2 />
              </AlertDialogMedia>
              <AlertDialogTitle>Remove from &ldquo;Acme&rdquo;?</AlertDialogTitle>
              <AlertDialogDescription>They lose edit access to this system immediately.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction>Remove</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </VariantRow>
      <VariantRow title="In context">
        <div className="flex w-full max-w-sm items-center justify-between rounded-lg border p-3">
          <div className="flex items-center gap-2 text-sm">
            <Settings2 className="size-4 text-muted-foreground" />
            Reset tokens to defaults
          </div>
          <AlertDialog>
            <AlertDialogTrigger render={<Button size="sm" variant="outline">Reset</Button>} />
            <AlertDialogContent size="sm">
              <AlertDialogHeader>
                <AlertDialogTitle>Reset all tokens?</AlertDialogTitle>
                <AlertDialogDescription>Overrides for light and dark are discarded.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction>Reset</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
