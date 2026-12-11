import { Blocks, Home, Palette, Settings } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const LINKS = [
  { label: "Overview", icon: Home },
  { label: "Style", icon: Palette },
  { label: "ProBlocks", icon: Blocks, badge: "New" },
  { label: "Settings", icon: Settings },
];

export default function Navbar4() {
  return (
    <div className="bg-background flex items-center gap-1 border-b px-6 py-2">
      {LINKS.map((l, i) => (
        <div
          key={l.label}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm ${i === 0 ? "bg-muted font-medium" : "text-muted-foreground hover:text-foreground"}`}
        >
          <l.icon size={14} strokeWidth={1.75} />
          {l.label}
          {l.badge && (
            <Badge variant="secondary" className="ml-0.5 px-1.5 py-0 text-[10px]">
              {l.badge}
            </Badge>
          )}
        </div>
      ))}
    </div>
  );
}
