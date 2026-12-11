import { ChevronDown } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const LINKS = ["Dashboard", "Projects", "Team", "Billing"];

export default function Navbar2() {
  return (
    <div className="bg-background flex items-center gap-1 border-b px-6 py-2.5">
      <Button variant="ghost" size="sm" className="gap-1.5 pl-1.5 font-medium">
        <Avatar size="sm">
          <AvatarFallback>AC</AvatarFallback>
        </Avatar>
        Acme Inc
        <ChevronDown size={14} strokeWidth={1.75} />
      </Button>
      <nav className="ml-4 flex items-center gap-1">
        {LINKS.map((l, i) => (
          <Button key={l} variant={i === 0 ? "secondary" : "ghost"} size="sm">
            {l}
          </Button>
        ))}
      </nav>
      <Badge variant="secondary" className="ml-auto">Pro plan</Badge>
    </div>
  );
}
