import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LpNavbar8() {
  return (
    <nav className="bg-background flex items-center justify-between border-b px-4 py-3">
      <span className="text-base font-semibold tracking-tight">Northwind</span>
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline">Sign in</Button>
        <Button variant="ghost" size="icon" aria-label="Open menu">
          <Menu size={18} strokeWidth={1.75} />
        </Button>
      </div>
    </nav>
  );
}
