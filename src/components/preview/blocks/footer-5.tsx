import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function Footer5() {
  return (
    <div className="bg-background px-6 py-12">
      <div className="mx-auto max-w-3xl text-center">
        <h3 className="text-2xl font-semibold tracking-tight">Ready to compile your system?</h3>
        <p className="text-muted-foreground mt-2 text-sm">
          Start free, export your first registry in under ten minutes.
        </p>
        <div className="mt-5 flex justify-center gap-3">
          <Button>
            Start free
            <ArrowRight size={14} strokeWidth={2} />
          </Button>
          <Button variant="outline">Book a demo</Button>
        </div>
        <Separator className="my-8" />
        <div className="text-muted-foreground flex flex-wrap items-center justify-center gap-4 text-xs">
          <span>© 2026 Acme Systems</span>
          <span>Privacy</span>
          <span>Terms</span>
          <span>Status</span>
        </div>
      </div>
    </div>
  );
}
