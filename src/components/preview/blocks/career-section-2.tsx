import { AspectRatio } from "@/components/ui/aspect-ratio";

export default function CareerSection2() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-4xl items-center gap-10 sm:grid-cols-2">
        <AspectRatio ratio={4 / 3} className="bg-muted text-muted-foreground flex items-center justify-center rounded-xl border">
          <span className="text-xs">Team photo</span>
        </AspectRatio>
        <div>
          <p className="text-muted-foreground text-sm font-medium">Culture</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">We build in the open, together</h2>
          <p className="text-muted-foreground mt-3 text-sm">
            Design and engineering sit in the same review. Every component ships with both disciplines signed
            off, and every decision is written down so the next person doesn&apos;t relitigate it.
          </p>
        </div>
      </div>
    </div>
  );
}
