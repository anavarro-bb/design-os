import { ArrowRight } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";

export default function HeroSection11() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-balance">
          See your tokens rendered before you ship them
        </h1>
        <p className="text-muted-foreground mt-4 text-pretty">
          Every change previews live against real components, so nothing reaches production
          unverified.
        </p>
        <Button className="mt-6">
          Open the live preview
          <ArrowRight size={16} strokeWidth={2} />
        </Button>
      </div>
      <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-xl border bg-card p-2 ring-1 ring-foreground/10">
        <AspectRatio ratio={16 / 9} className="bg-muted rounded-lg">
          <div className="flex h-full items-center justify-center">
            <p className="text-muted-foreground text-sm">Registry preview</p>
          </div>
        </AspectRatio>
      </div>
    </div>
  );
}
