import { Bell, Search } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

const LINKS = ["Overview", "Style", "Color", "ProBlocks"];

export default function Navbar3() {
  return (
    <div className="bg-background flex items-center gap-4 border-b px-6 py-3">
      <div className="bg-primary text-primary-foreground grid size-6 place-items-center rounded-md text-xs font-semibold">
        A
      </div>
      <nav className="flex items-center gap-4 text-sm">
        {LINKS.map((l, i) => (
          <span key={l} className={i === 1 ? "font-medium" : "text-muted-foreground"}>
            {l}
          </span>
        ))}
      </nav>
      <InputGroup className="ml-auto w-48">
        <InputGroupAddon>
          <Search size={14} strokeWidth={1.75} />
        </InputGroupAddon>
        <InputGroupInput placeholder="Search" />
      </InputGroup>
      <Button variant="ghost" size="icon" aria-label="Notifications">
        <Bell size={16} strokeWidth={1.75} />
      </Button>
      <Avatar size="sm">
        <AvatarFallback>AN</AvatarFallback>
      </Avatar>
    </div>
  );
}
