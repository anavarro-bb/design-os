import { Bell, Search } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const LINKS = ["Overview", "Tokens", "Components", "Registry"];

export default function HeaderSection18() {
  return (
    <div className="bg-background grid grid-cols-[auto_1fr_auto] items-center gap-6 border-b px-6 py-4">
      <span className="text-lg font-semibold tracking-tight">Palette</span>
      <nav className="hidden items-center justify-center gap-5 text-sm sm:flex">
        {LINKS.map((link) => (
          <span key={link} className="text-muted-foreground hover:text-foreground">
            {link}
          </span>
        ))}
      </nav>
      <div className="flex items-center justify-end gap-1">
        <Button variant="ghost" size="icon-sm" aria-label="Search">
          <Search size={15} strokeWidth={1.75} />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Notifications">
          <Bell size={15} strokeWidth={1.75} />
        </Button>
        <Avatar size="sm">
          <AvatarFallback>AN</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}
