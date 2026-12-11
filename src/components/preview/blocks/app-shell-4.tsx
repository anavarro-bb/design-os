import { BarChart3, Blocks, Palette, Settings } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const NAV = [
  { label: "Overview", icon: BarChart3 },
  { label: "Style", icon: Palette, active: true },
  { label: "ProBlocks", icon: Blocks },
  { label: "Settings", icon: Settings },
];

export default function AppShell4() {
  return (
    <div className="bg-background flex">
      <aside className="w-48 border-r p-3">
        <div className="mb-4 flex items-center gap-2 px-1">
          <div className="bg-primary text-primary-foreground grid size-6 place-items-center rounded-md text-xs font-semibold">
            A
          </div>
          <span className="text-sm font-medium">Acme Systems</span>
        </div>
        <nav className="space-y-0.5">
          {NAV.map((item) => (
            <div
              key={item.label}
              className={`flex items-center gap-2 rounded-md px-2.5 py-1.5 text-sm ${item.active ? "bg-muted font-medium" : "text-muted-foreground"}`}
            >
              <item.icon size={14} strokeWidth={1.75} />
              {item.label}
            </div>
          ))}
        </nav>
      </aside>
      <div className="flex-1">
        <header className="flex items-center justify-between border-b px-6 py-4">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Style</h1>
            <p className="text-muted-foreground mt-0.5 text-sm">Base color, radius and shadow tokens.</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary">Nova</Badge>
            <Button size="sm">Publish</Button>
            <Avatar size="sm">
              <AvatarFallback>AN</AvatarFallback>
            </Avatar>
          </div>
        </header>
        <div className="p-6">
          <div className="text-muted-foreground bg-muted/40 grid h-32 place-items-center rounded-lg border border-dashed text-sm">
            Replace this div with your content
          </div>
        </div>
      </div>
    </div>
  );
}
