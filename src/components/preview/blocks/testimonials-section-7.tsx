import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

const QUOTES = [
  { name: "Theo Alcázar", role: "Founder, Driftwork", body: "The lint rules caught contrast issues our team missed for months." },
  { name: "Priya Nair", role: "Eng manager, Fathom", body: "Exporting as a shadcn registry cut onboarding time in half." },
  { name: "Soo-ah Lim", role: "Design engineer", body: "One token set, every surface. No more drift between Figma and code." },
];

export default function TestimonialsSection7() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto flex max-w-5xl gap-4 overflow-x-auto pb-2">
        {QUOTES.map((q) => (
          <Card key={q.name} className="min-w-[260px] shrink-0">
            <CardContent className="space-y-3">
              <p className="text-sm">{q.body}</p>
              <div className="flex items-center gap-2 pt-1">
                <Avatar size="sm">
                  <AvatarFallback>{q.name[0]}</AvatarFallback>
                </Avatar>
                <div className="leading-tight">
                  <p className="text-sm font-medium">{q.name}</p>
                  <p className="text-muted-foreground text-xs">{q.role}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
