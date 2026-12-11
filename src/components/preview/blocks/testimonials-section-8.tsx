import { Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

const QUOTES = [
  { name: "Mara Jensen", rating: 5, body: "Every surface stays in sync, finally." },
  { name: "Theo Alcázar", rating: 5, body: "Caught contrast issues we missed for months." },
  { name: "Priya Nair", rating: 4, body: "Cut onboarding time in half." },
];

export default function TestimonialsSection8() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-3">
        {QUOTES.map((q) => (
          <Card key={q.name}>
            <CardContent className="space-y-3">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} strokeWidth={1.75} className={i < q.rating ? "fill-primary text-primary" : "text-muted-foreground"} />
                ))}
              </div>
              <p className="text-sm">{q.body}</p>
              <div className="flex items-center gap-2 pt-1">
                <Avatar size="sm">
                  <AvatarFallback>{q.name[0]}</AvatarFallback>
                </Avatar>
                <p className="text-sm font-medium">{q.name}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
