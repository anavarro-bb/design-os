import { Button } from "@/components/ui/button";

export default function ProductHeader9() {
  return (
    <div className="bg-background flex items-center justify-between gap-4 px-6 py-8">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Linen Throw Blanket</h1>
        <p className="mt-1 text-lg font-semibold">$45.00</p>
      </div>
      <Button size="sm">Add to cart</Button>
    </div>
  );
}
