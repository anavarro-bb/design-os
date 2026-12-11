import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Banner5() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 bg-muted px-4 py-2.5 text-sm">
      <span>ProBlocks now includes 25 new landing sections.</span>
      <Button size="xs" variant="outline">
        Browse blocks
        <ArrowRight size={12} strokeWidth={2} />
      </Button>
    </div>
  );
}
