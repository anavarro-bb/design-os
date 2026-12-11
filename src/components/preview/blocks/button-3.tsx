import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Button3() {
  return (
    <div className="flex flex-wrap items-center gap-3 px-6 py-10">
      <Button>
        <Download size={16} strokeWidth={1.75} />
        Download
      </Button>
      <Button variant="outline">
        Continue
        <ArrowRight size={16} strokeWidth={1.75} />
      </Button>
    </div>
  );
}
