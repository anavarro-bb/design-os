import { Star, ThumbsUp } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const REVIEWS = [
  {
    name: "Marcus Webb",
    initials: "MW",
    rating: 5,
    verified: true,
    body: "The build quality on this desk lamp is excellent. The dimmer feels precise and the aluminum finish matches my setup perfectly.",
    helpful: 24,
  },
  {
    name: "Alina Petrov",
    initials: "AP",
    rating: 4,
    verified: true,
    body: "Great lamp overall, shipping took a bit longer than expected but customer support was responsive.",
    helpful: 9,
  },
];

export default function ReviewsSection2() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-xl space-y-5">
        {REVIEWS.map((r, i) => (
          <div key={r.name}>
            <div className="flex items-start gap-3">
              <Avatar>
                <AvatarFallback>{r.initials}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium">{r.name}</p>
                  {r.verified && <Badge variant="secondary">Verified purchase</Badge>}
                </div>
                <div className="my-1 flex gap-0.5 text-primary">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={12} fill={j < r.rating ? "currentColor" : "none"} strokeWidth={1.5} />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">{r.body}</p>
                <Button variant="ghost" size="sm" className="mt-2 px-1.5 text-muted-foreground">
                  <ThumbsUp size={13} />
                  Helpful ({r.helpful})
                </Button>
              </div>
            </div>
            {i < REVIEWS.length - 1 && <Separator className="mt-5" />}
          </div>
        ))}
      </div>
    </div>
  );
}
