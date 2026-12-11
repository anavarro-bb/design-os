import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function ProductHeader10() {
  return (
    <div className="bg-background px-6 py-10">
      <div className="flex items-center gap-2">
        <Avatar size="sm">
          <AvatarFallback>CW</AvatarFallback>
        </Avatar>
        <span className="text-muted-foreground text-sm">Sold by Clara Woods</span>
        <Badge variant="secondary">Top rated</Badge>
      </div>
      <h1 className="mt-3 text-2xl font-semibold tracking-tight">Handmade Ceramic Vase</h1>
      <p className="mt-1 text-xl font-semibold">$68.00</p>
      <Button className="mt-5">Add to cart</Button>
    </div>
  );
}
