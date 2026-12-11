import { ArrowLeft } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";

export default function NotFoundSection3() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-sm text-center">
        <AspectRatio ratio={1} className="mx-auto max-w-[180px] grid place-items-center overflow-hidden rounded-xl bg-muted">
          <span className="text-4xl font-semibold text-muted-foreground">404</span>
        </AspectRatio>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight">Lost in the registry</h1>
        <p className="text-muted-foreground mt-2 text-sm">This component or page doesn&apos;t exist anymore.</p>
        <Button variant="outline" className="mt-5">
          <ArrowLeft size={14} strokeWidth={1.75} /> Back to previous page
        </Button>
      </div>
    </div>
  );
}
