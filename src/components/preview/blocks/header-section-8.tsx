import { Globe } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const LINKS = ["Product", "Pricing", "Docs"];

export default function HeaderSection8() {
  return (
    <div className="bg-background flex items-center gap-6 border-b px-6 py-3">
      <span className="text-lg font-semibold tracking-tight">Palette</span>
      <nav className="hidden items-center gap-5 text-sm sm:flex">
        {LINKS.map((link) => (
          <span key={link} className="text-muted-foreground hover:text-foreground">
            {link}
          </span>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-3">
        <Badge variant="outline" className="gap-1">
          <Globe size={12} strokeWidth={1.75} />
          EN
        </Badge>
        <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
          Account
        </Button>
        <Avatar size="sm">
          <AvatarFallback>AN</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}
