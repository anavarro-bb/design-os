import { Star } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const BREAKDOWN = [
  { stars: 5, pct: 72 },
  { stars: 4, pct: 18 },
  { stars: 3, pct: 6 },
  { stars: 2, pct: 3 },
  { stars: 1, pct: 1 },
];

export default function ReviewsSection1() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-md">
        <div className="mb-5 flex items-center gap-4">
          <p className="text-4xl font-semibold">4.6</p>
          <div>
            <div className="flex gap-0.5 text-primary">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">Based on 842 reviews</p>
          </div>
        </div>
        <div className="space-y-2">
          {BREAKDOWN.map((row) => (
            <div key={row.stars} className="flex items-center gap-3">
              <span className="w-10 text-sm text-muted-foreground">{row.stars} star</span>
              <Progress value={row.pct} className="flex-1" />
              <span className="w-8 text-right text-sm text-muted-foreground">{row.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
