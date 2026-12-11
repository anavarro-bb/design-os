import { Search, ShoppingCart, User } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function StoreNavbar5() {
  return (
    <header className="flex h-12 items-center justify-between border-b bg-background px-4">
      <div className="bg-primary text-primary-foreground grid size-5 place-items-center rounded-md text-[10px] font-semibold">
        A
      </div>
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon-sm" aria-label="Search">
          <Search size={14} strokeWidth={1.75} />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Account">
          <User size={14} strokeWidth={1.75} />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Cart">
          <ShoppingCart size={14} strokeWidth={1.75} />
        </Button>
      </div>
    </header>
  );
}
