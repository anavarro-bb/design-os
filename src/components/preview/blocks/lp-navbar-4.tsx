import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LpNavbar4() {
  return (
    <div className="bg-background border-b">
      <div className="bg-primary text-primary-foreground flex items-center justify-center gap-1.5 px-6 py-1.5 text-xs font-medium">
        Northwind 2.0 is here
        <ArrowRight size={12} strokeWidth={2} />
      </div>
      <nav className="flex items-center gap-6 px-6 py-3">
        <span className="text-base font-semibold tracking-tight">Northwind</span>
        <div className="flex items-center gap-5 text-sm">
          <span className="text-muted-foreground">Product</span>
          <span className="text-muted-foreground">Changelog</span>
        </div>
        <Button size="sm" className="ml-auto">Get started</Button>
      </nav>
    </div>
  );
}
