import { ArrowUpRight, Globe, MessageCircle } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const LINKS = ["Changelog", "Docs", "Status", "Pricing"];

export default function Footer3() {
  return (
    <div className="bg-background px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-primary text-primary-foreground grid size-6 place-items-center rounded-md text-xs font-semibold">
              A
            </div>
            <span className="font-medium">Acme Systems</span>
          </div>
          <nav className="flex items-center gap-5 text-sm">
            {LINKS.map((l) => (
              <span key={l} className="text-muted-foreground hover:text-foreground flex items-center gap-1">
                {l}
                {l === "Docs" && <ArrowUpRight size={12} strokeWidth={2} />}
              </span>
            ))}
          </nav>
        </div>
        <Separator className="my-6" />
        <div className="flex items-center justify-between text-xs">
          <p className="text-muted-foreground">© 2026 Acme Systems. All rights reserved.</p>
          <div className="text-muted-foreground flex gap-3">
            <MessageCircle size={16} strokeWidth={1.75} />
            <Globe size={16} strokeWidth={1.75} />
          </div>
        </div>
      </div>
    </div>
  );
}
