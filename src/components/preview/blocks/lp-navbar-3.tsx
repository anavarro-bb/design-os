import { Button } from "@/components/ui/button";

export default function LpNavbar3() {
  return (
    <nav className="bg-background grid grid-cols-3 items-center border-b px-6 py-3">
      <div className="flex items-center gap-5 text-sm">
        <span className="text-muted-foreground hover:text-foreground transition-colors">Product</span>
        <span className="text-muted-foreground hover:text-foreground transition-colors">Pricing</span>
      </div>
      <span className="justify-self-center text-base font-semibold tracking-tight">Northwind</span>
      <div className="flex justify-end gap-2">
        <Button variant="ghost" size="sm">Sign in</Button>
        <Button size="sm">Try free</Button>
      </div>
    </nav>
  );
}
