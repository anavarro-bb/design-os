import { Bell, Settings } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export default function HeaderSection13() {
  return (
    <div className="bg-background flex items-center gap-3 border-b px-4 py-2">
      <div className="bg-primary text-primary-foreground grid size-6 place-items-center rounded-md text-[10px] font-semibold">
        P
      </div>
      <p className="text-muted-foreground text-sm">Workspace / tokens</p>
      <div className="ml-auto flex items-center gap-1">
        <Button variant="ghost" size="icon-sm" aria-label="Notifications">
          <Bell size={15} strokeWidth={1.75} />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Settings">
          <Settings size={15} strokeWidth={1.75} />
        </Button>
        <Avatar size="sm">
          <AvatarFallback>AN</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}
