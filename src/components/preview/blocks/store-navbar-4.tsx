import { ShoppingCart } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function StoreNavbar4() {
  return (
    <header className="flex h-14 items-center justify-between border-b bg-background px-6">
      <nav className="flex items-center gap-5 text-sm">
        <div className="bg-primary text-primary-foreground grid size-6 place-items-center rounded-md text-xs font-semibold">
          A
        </div>
        <span className="font-medium">New</span>
        <span className="text-muted-foreground">Sale</span>
      </nav>
      <div className="flex items-center gap-3">
        <ShoppingCart size={16} strokeWidth={1.75} className="text-muted-foreground" />
        <div className="flex items-center gap-2">
          <Avatar size="sm">
            <AvatarFallback>MJ</AvatarFallback>
          </Avatar>
          <span className="text-sm font-medium">Mara Jensen</span>
        </div>
      </div>
    </header>
  );
}
