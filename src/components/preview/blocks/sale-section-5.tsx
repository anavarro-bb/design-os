import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";

export default function SaleSection5() {
  return (
    <div className="px-6 py-12">
      <div className="mx-auto grid max-w-4xl items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="text-muted-foreground text-sm font-medium">Member sale</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">25% off, this week only</h2>
          <p className="text-muted-foreground mt-3 text-sm">
            Applies automatically at checkout for every registered member, no code needed.
          </p>
          <Button className="mt-5">Shop the sale</Button>
        </div>
        <AspectRatio ratio={4 / 3} className="grid place-items-center overflow-hidden rounded-xl bg-muted">
          <span className="text-muted-foreground text-sm">Sale banner</span>
        </AspectRatio>
      </div>
    </div>
  );
}
