import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CtaSection7() {
  return (
    <div className="border-y px-6 py-4">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium">Ready to export your first registry?</p>
        <Button size="sm">
          Get started
          <ArrowRight size={14} strokeWidth={2} />
        </Button>
      </div>
    </div>
  );
}
