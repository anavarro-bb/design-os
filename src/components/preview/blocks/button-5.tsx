import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Button5() {
  return (
    <div className="flex flex-wrap items-center gap-3 px-6 py-10">
      <Button disabled>
        <Loader2 size={16} strokeWidth={1.75} className="animate-spin" />
        Saving...
      </Button>
      <Button variant="outline" disabled>
        Disabled
      </Button>
      <Button variant="secondary" disabled>
        Unavailable
      </Button>
    </div>
  );
}
