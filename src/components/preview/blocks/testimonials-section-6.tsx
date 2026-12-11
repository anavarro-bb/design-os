import { Quote } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function TestimonialsSection6() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <Quote size={28} strokeWidth={1.5} className="text-muted-foreground mx-auto" />
        <p className="mt-4 text-xl font-medium tracking-tight">
          &ldquo;We replaced four Figma libraries with one registry. Every surface stays in sync,
          and onboarding takes a day instead of a month.&rdquo;
        </p>
        <div className="mt-5 flex items-center justify-center gap-2">
          <Avatar size="sm">
            <AvatarFallback>MJ</AvatarFallback>
          </Avatar>
          <div className="text-left leading-tight">
            <p className="text-sm font-medium">Mara Jensen</p>
            <p className="text-muted-foreground text-xs">Design lead, Orbital</p>
          </div>
        </div>
      </div>
    </div>
  );
}
