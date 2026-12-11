import { Search } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

export default function Header2() {
  return (
    <div className="bg-background flex items-center gap-4 border-b px-6 py-3">
      <div className="bg-primary text-primary-foreground grid size-7 place-items-center rounded-md text-xs font-semibold">
        A
      </div>
      <Badge variant="outline">Workspace</Badge>
      <InputGroup className="ml-4 hidden w-72 sm:flex">
        <InputGroupAddon>
          <Search size={16} strokeWidth={1.75} />
        </InputGroupAddon>
        <InputGroupInput placeholder="Search components, tokens..." />
      </InputGroup>
      <div className="ml-auto flex items-center gap-3">
        <Button variant="outline" size="sm">Invite</Button>
        <Avatar className="size-7">
          <AvatarFallback>AN</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}
