import { Search, ShoppingCart } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function StoreNavbar2() {
  return (
    <header className="flex h-14 items-center gap-4 border-b bg-background px-6">
      <div className="bg-primary text-primary-foreground grid size-6 shrink-0 place-items-center rounded-md text-xs font-semibold">
        A
      </div>
      <div className="relative max-w-sm flex-1">
        <Search size={14} strokeWidth={1.75} className="text-muted-foreground absolute top-1/2 left-2.5 -translate-y-1/2" />
        <Input placeholder="Search products" className="pl-8" />
      </div>
      <ShoppingCart size={16} strokeWidth={1.75} className="text-muted-foreground shrink-0" />
    </header>
  );
}
