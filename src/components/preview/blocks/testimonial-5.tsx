import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const LOGOS_QUOTE = {
  name: "Soo-ah Lim",
  role: "Product designer, Fathom",
  body: "Our handoff doc used to be forty screenshots. Now it's one link to the registry, and it never goes stale.",
};

export default function Testimonial5() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 sm:flex-row">
        <Avatar size="lg">
          <AvatarFallback>SL</AvatarFallback>
        </Avatar>
        <Separator orientation="vertical" className="hidden h-16 sm:block" />
        <div>
          <Badge variant="secondary">Trusted by 1,200+ teams</Badge>
          <p className="mt-3 text-lg font-medium tracking-tight text-balance">
            &ldquo;{LOGOS_QUOTE.body}&rdquo;
          </p>
          <p className="text-muted-foreground mt-2 text-sm">
            {LOGOS_QUOTE.name}, {LOGOS_QUOTE.role}
          </p>
        </div>
      </div>
    </div>
  );
}
