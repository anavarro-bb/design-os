import { Button } from "@/components/ui/button";

const LINKS = ["Product", "Pricing", "Docs"];

export default function LpNavbar5() {
  return (
    <div className="relative">
      <div className="bg-foreground grid h-40 place-items-center">
        <span className="text-background/60 text-sm">Hero background</span>
      </div>
      <nav className="absolute inset-x-0 top-0 flex items-center gap-6 px-6 py-4">
        <span className="text-background text-base font-semibold tracking-tight">Northwind</span>
        <div className="flex items-center gap-5 text-sm">
          {LINKS.map((l) => (
            <span key={l} className="text-background/70 hover:text-background transition-colors">
              {l}
            </span>
          ))}
        </div>
        <Button size="sm" variant="secondary" className="ml-auto">Get started</Button>
      </nav>
    </div>
  );
}
