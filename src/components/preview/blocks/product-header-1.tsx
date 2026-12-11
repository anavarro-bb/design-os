import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProductHeader1() {
  return (
    <div className="bg-background flex flex-wrap items-start justify-between gap-4 px-6 py-10">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Aria Desk Lamp</h1>
        <div className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
          <Star size={14} className="fill-primary text-primary" />
          4.8 (326 reviews)
        </div>
        <p className="mt-3 text-2xl font-semibold">$89.00</p>
      </div>
      <Button size="lg">Add to cart</Button>
    </div>
  );
}
