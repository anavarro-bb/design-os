import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const LINKS = ["Product", "Pricing", "Docs"];

export default function HeaderSection9() {
  return (
    <div className="bg-background border-b">
      <div className="bg-primary text-primary-foreground flex items-center justify-center gap-2 px-6 py-2 text-xs font-medium">
        <span>Registry export is now generally available</span>
        <span className="underline underline-offset-2">Read the changelog</span>
      </div>
      <div className="flex items-center gap-6 px-6 py-4">
        <span className="text-lg font-semibold tracking-tight">Palette</span>
        <nav className="hidden items-center gap-5 text-sm sm:flex">
          {LINKS.map((link) => (
            <span key={link} className="text-muted-foreground hover:text-foreground">
              {link}
            </span>
          ))}
        </nav>
        <Button size="sm" className="ml-auto">
          Start free
          <ArrowRight size={14} strokeWidth={2} />
        </Button>
      </div>
    </div>
  );
}
