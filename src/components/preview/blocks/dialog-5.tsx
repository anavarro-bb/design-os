import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";

export default function Dialog5() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-xs">
        <Dialog>
          <DialogTrigger render={<Button className="w-full">Checkout</Button>} />
          <DialogContent>
            <DialogHeader className="items-center text-center">
              <CheckCircle2 size={28} strokeWidth={1.75} className="text-primary" />
              <DialogTitle>Order confirmed</DialogTitle>
              <DialogDescription>Order #10234 ships within 2 business days.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button className="w-full">Done</Button>} />
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
