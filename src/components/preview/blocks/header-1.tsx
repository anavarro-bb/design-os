import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

const LINKS = ["Product", "Pricing", "Docs", "Changelog"];

export default function Header1() {
  return (
    <div className="bg-background flex items-center gap-6 border-b px-6 py-4">
      <div className="bg-primary text-primary-foreground grid size-7 place-items-center rounded-md text-xs font-semibold">
        A
      </div>
      <nav className="hidden items-center gap-5 text-sm sm:flex">
        {LINKS.map((l) => (
          <span key={l} className="text-muted-foreground hover:text-foreground">
            {l}
          </span>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-2">
        <Button variant="ghost" size="sm" className="hidden sm:inline-flex">Sign in</Button>
        <Button size="sm">Start free</Button>
        <Button variant="ghost" size="icon" className="sm:hidden" aria-label="Menu">
          <Menu size={16} strokeWidth={1.75} />
        </Button>
      </div>
    </div>
  );
}
