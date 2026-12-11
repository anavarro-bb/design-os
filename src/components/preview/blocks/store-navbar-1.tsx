import { ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function StoreNavbar1() {
  return (
    <header className="flex h-14 items-center justify-between border-b bg-background px-6">
      <div className="bg-primary text-primary-foreground grid size-6 place-items-center rounded-md text-xs font-semibold">
        A
      </div>
      <nav className="hidden items-center gap-5 text-sm sm:flex">
        <span className="font-medium">New</span>
        <span className="text-muted-foreground">Furniture</span>
        <span className="text-muted-foreground">Lighting</span>
        <span className="text-muted-foreground">Sale</span>
      </nav>
      <Button variant="ghost" size="icon" aria-label="Cart" className="relative">
        <ShoppingCart size={16} strokeWidth={1.75} />
        <Badge className="absolute -top-1 -right-1 h-4 min-w-4 px-1 text-[10px]">3</Badge>
      </Button>
    </header>
  );
}
