import { Truck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Incentive6() {
  return (
    <div className="px-6 py-4">
      <div className="mx-auto flex max-w-4xl items-center justify-between rounded-xl border bg-muted/40 px-5 py-3">
        <div className="flex items-center gap-2 text-sm">
          <Truck size={16} strokeWidth={1.75} className="text-primary" />
          Free shipping on orders over $50
        </div>
        <Button size="sm" variant="outline">
          Shop now
        </Button>
      </div>
    </div>
  );
}
