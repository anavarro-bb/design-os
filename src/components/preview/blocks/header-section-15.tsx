import { Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const LINKS = ["Product", "Pricing", "Changelog"];

export default function HeaderSection15() {
  return (
    <div className="bg-background flex items-center gap-6 border-b px-6 py-4">
      <span className="text-lg font-semibold tracking-tight">Palette</span>
      <nav className="hidden items-center gap-5 text-sm sm:flex">
        {LINKS.map((link) => (
          <span key={link} className="text-muted-foreground hover:text-foreground">
            {link}
          </span>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-2">
        <Badge className="gap-1">
          <Zap size={12} strokeWidth={2} />
          New
        </Badge>
        <Button size="sm">Upgrade plan</Button>
      </div>
    </div>
  );
}
