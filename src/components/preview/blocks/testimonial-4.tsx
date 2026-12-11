import { Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

const QUOTES = [
  { name: "Theo Alcázar", role: "Founder, Driftwork", rating: 5, body: "The lint rules caught contrast issues our designers missed for months." },
  { name: "Priya Nair", role: "Eng manager, Fathom", rating: 5, body: "Exporting the system as a registry cut our onboarding time in half." },
  { name: "Jonas Reiter", role: "Design engineer, Velo", rating: 4, body: "Still migrating our oldest components, but the tooling makes it painless." },
  { name: "Elin Virtanen", role: "Staff designer, Nordhaus", rating: 5, body: "First tool that extended our shadcn setup instead of fighting it." },
];

export default function Testimonial4() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
        {QUOTES.map((q) => (
          <Card key={q.name}>
            <CardContent className="space-y-3">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    strokeWidth={1.5}
                    className={i < q.rating ? "fill-primary text-primary" : "text-muted-foreground"}
                  />
                ))}
              </div>
              <p className="text-sm">{q.body}</p>
              <div className="flex items-center gap-2">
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
