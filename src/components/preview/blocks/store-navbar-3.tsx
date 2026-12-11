import { ChevronDown, ShoppingCart } from "lucide-react";

const CATEGORIES = ["Furniture", "Lighting", "Audio", "Accessories"];

export default function StoreNavbar3() {
  return (
    <header className="border-b bg-background">
      <div className="flex h-14 items-center justify-between px-6">
        <div className="bg-primary text-primary-foreground grid size-6 place-items-center rounded-md text-xs font-semibold">
          A
        </div>
        <ShoppingCart size={16} strokeWidth={1.75} className="text-muted-foreground" />
      </div>
      <nav className="flex items-center gap-5 border-t px-6 py-2 text-sm">
        {CATEGORIES.map((c) => (
          <span key={c} className="text-muted-foreground flex items-center gap-1 hover:text-foreground">
            {c} <ChevronDown size={12} strokeWidth={1.75} />
          </span>
        ))}
      </nav>
    </header>
  );
}
