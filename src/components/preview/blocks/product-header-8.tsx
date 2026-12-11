import { Button } from "@/components/ui/button";

export default function ProductHeader8() {
  return (
    <div className="bg-background px-6 py-10">
      <div className="bg-destructive/10 text-destructive mb-4 inline-flex rounded-md px-2.5 py-1 text-xs font-medium">
        20% off — ends Friday
      </div>
      <h1 className="text-2xl font-semibold tracking-tight">Drift Running Shoes</h1>
      <div className="mt-1 flex items-center gap-2">
        <p className="text-xl font-semibold">$79.20</p>
        <p className="text-muted-foreground text-sm line-through">$99.00</p>
      </div>
      <Button className="mt-5">Add to cart</Button>
    </div>
  );
}
