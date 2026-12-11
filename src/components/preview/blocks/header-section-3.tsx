import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const LINKS = ["Tokens", "Components", "Registry", "Pricing"];

export default function HeaderSection3() {
  return (
    <div className="bg-background flex items-center gap-8 border-b px-6 py-4">
      <span className="text-lg font-semibold tracking-tight">Palette</span>
      <nav className="hidden items-center gap-6 text-sm sm:flex">
        {LINKS.map((link) => (
          <span
            key={link}
            className="text-muted-foreground hover:text-foreground underline-offset-4 hover:underline"
          >
            {link}
          </span>
        ))}
      </nav>
      <Button size="sm" className="ml-auto">
        Start free
        <ArrowRight size={14} strokeWidth={2} />
      </Button>
    </div>
  );
}
