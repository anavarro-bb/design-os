import { Bell, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LpNavbar9() {
  return (
    <div className="bg-background border-b">
      <div className="text-muted-foreground flex items-center justify-end gap-4 px-6 py-1.5 text-xs">
        <span className="hover:text-foreground">Status</span>
        <span className="hover:text-foreground">Careers</span>
        <HelpCircle size={13} strokeWidth={1.75} />
      </div>
      <nav className="flex items-center gap-6 border-t px-6 py-3">
        <span className="text-base font-semibold tracking-tight">Northwind</span>
        <div className="flex items-center gap-5 text-sm">
          <span className="text-muted-foreground">Product</span>
          <span className="text-muted-foreground">Pricing</span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell size={16} strokeWidth={1.75} />
          </Button>
          <Button size="sm">Get started</Button>
        </div>
      </nav>
    </div>
  );
}
