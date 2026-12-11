import { Quote } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function Testimonial3() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <Badge variant="secondary">Case study</Badge>
        <Quote size={28} strokeWidth={1.5} className="text-muted-foreground mt-4" />
        <p className="mt-3 text-2xl font-medium tracking-tight text-balance">
          We replaced four Figma libraries and a component wiki with one registry. Every surface
          — marketing site, dashboard, internal tools — stays in sync automatically.
        </p>
        <div className="mt-6 flex items-center gap-3">
          <Avatar>
            <AvatarFallback>MJ</AvatarFallback>
          </Avatar>
          <div className="leading-tight">
            <p className="font-medium">Mara Jensen</p>
            <p className="text-muted-foreground text-sm">Design lead, Orbital</p>
          </div>
        </div>
      </div>
    </div>
  );
}
