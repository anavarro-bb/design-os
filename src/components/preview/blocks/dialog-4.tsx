import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export default function Dialog4() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-xs">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" className="w-full">Share collection</Button>} />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Share &ldquo;Home &amp; Living&rdquo;</DialogTitle>
              <DialogDescription>Anyone with the link can view this collection.</DialogDescription>
            </DialogHeader>
            <div className="flex items-center gap-2">
              <Input readOnly defaultValue="https://acme.store/c/home-living" />
              <Button variant="outline" size="icon" aria-label="Copy link">
                <Copy size={16} strokeWidth={1.75} />
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
