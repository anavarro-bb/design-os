import { Quote } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

const QUOTES = [
  { name: "Mara Jensen", role: "Design lead, Orbital", body: "We replaced four Figma libraries with one registry. Every surface stays in sync." },
  { name: "Theo Alcázar", role: "Founder, Driftwork", body: "The lint rules caught contrast issues our designers missed for months." },
  { name: "Priya Nair", role: "Eng manager, Fathom", body: "Exporting the system as a shadcn registry cut our onboarding time in half." },
];

export default function Testimonial1() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-3">
        {QUOTES.map((q) => (
          <Card key={q.name}>
            <CardContent className="space-y-3">
              <Quote size={18} strokeWidth={1.75} className="text-muted-foreground" />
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
