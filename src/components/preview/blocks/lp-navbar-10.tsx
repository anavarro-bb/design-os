import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export default function LpNavbar10() {
  return (
    <nav className="bg-background flex items-center gap-6 border-b px-6 py-3">
      <span className="text-base font-semibold tracking-tight">Northwind</span>
      <div className="flex items-center gap-5 text-sm">
        <span className="font-medium">Dashboard</span>
        <span className="text-muted-foreground">Billing</span>
      </div>
      <div className="ml-auto flex items-center gap-3">
        <Button variant="outline" size="sm">Invite team</Button>
        <Avatar className="size-7">
          <AvatarFallback>PS</AvatarFallback>
        </Avatar>
      </div>
    </nav>
  );
}
