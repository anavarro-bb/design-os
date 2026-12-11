import { Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Testimonial2() {
  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <div className="flex justify-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={16} strokeWidth={1.5} className="fill-primary text-primary" />
          ))}
        </div>
        <p className="mt-5 text-xl font-medium tracking-tight text-balance">
          &ldquo;This is the first design system tool that didn&apos;t fight our existing shadcn setup. It extended it.&rdquo;
        </p>
        <div className="mt-5 flex items-center justify-center gap-2">
          <Avatar size="sm">
            <AvatarFallback>DK</AvatarFallback>
          </Avatar>
          <p className="text-muted-foreground text-sm">Dana Kovač, Staff designer at Rivergate</p>
        </div>
      </div>
    </div>
  );
}
