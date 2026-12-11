import { Button } from "@/components/ui/button";

const LINKS = ["Product", "Pricing", "Customers", "Docs"];

export default function LpNavbar1() {
  return (
    <nav className="bg-background flex items-center gap-6 border-b px-6 py-3">
      <span className="text-base font-semibold tracking-tight">Northwind</span>
      <div className="flex items-center gap-5 text-sm">
        {LINKS.map((l) => (
          <span key={l} className="text-muted-foreground hover:text-foreground transition-colors">
            {l}
          </span>
        ))}
      </div>
      <div className="ml-auto flex items-center gap-2">
        <Button variant="ghost" size="sm">Sign in</Button>
        <Button size="sm">Get started</Button>
      </div>
    </nav>
  );
}
