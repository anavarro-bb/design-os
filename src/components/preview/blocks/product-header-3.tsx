import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export default function ProductHeader3() {
  return (
    <div className="bg-background px-6 py-10">
      <h1 className="text-2xl font-semibold tracking-tight">Harbor Sneaker</h1>
      <p className="mt-1 text-xl font-semibold">$112.00</p>
      <div className="mt-5 space-y-3">
        <div>
          <p className="text-sm font-medium">Size</p>
          <ToggleGroup variant="outline" className="mt-2">
            {["38", "39", "40", "41", "42"].map((s) => (
              <ToggleGroupItem key={s} value={s}>{s}</ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <div>
          <p className="text-sm font-medium">Color</p>
          <ToggleGroup variant="outline" className="mt-2">
            <ToggleGroupItem value="black">Black</ToggleGroupItem>
            <ToggleGroupItem value="sand">Sand</ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>
      <Button className="mt-5">Add to cart</Button>
    </div>
  );
}
