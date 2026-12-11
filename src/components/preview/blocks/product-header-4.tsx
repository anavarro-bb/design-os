import { PackageCheck, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function ProductHeader4() {
  return (
    <div className="bg-background px-6 py-10">
      <h1 className="text-2xl font-semibold tracking-tight">Solace Office Chair</h1>
      <p className="mt-1 text-xl font-semibold">$349.00</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Badge variant="secondary">
          <PackageCheck size={12} />
          In stock
        </Badge>
        <Badge variant="outline">
          <Truck size={12} />
          Free shipping over $200
        </Badge>
      </div>
      <Button className="mt-5">Add to cart</Button>
    </div>
  );
}
