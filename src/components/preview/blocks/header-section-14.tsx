import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const LINKS = ["Overview", "Members", "Settings"];
const INITIALS = ["AN", "MR", "KT"];

export default function HeaderSection14() {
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
      <div className="ml-auto flex items-center gap-3">
        <AvatarGroup>
          {INITIALS.map((initials) => (
            <Avatar key={initials} size="sm">
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
          ))}
          <AvatarGroupCount className="size-6 text-xs">+12</AvatarGroupCount>
        </AvatarGroup>
        <Button size="sm">Invite</Button>
      </div>
    </div>
  );
}
