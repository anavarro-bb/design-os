import { TrendingUp } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Stats5() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-muted-foreground text-sm font-medium">Growth</p>
        <p className="mt-2 text-5xl font-semibold tracking-tight">62,980</p>
        <p className="text-muted-foreground mt-1 text-sm">components shipped across every registry</p>
        <p className="mt-3 flex items-center justify-center gap-1 text-sm text-primary">
          <TrendingUp size={14} strokeWidth={2} />
          +18.4% quarter over quarter
        </p>
        <div className="mt-8 flex items-center justify-center -space-x-2">
          {["IN", "MW", "SL", "TO", "DK"].map((i) => (
            <Avatar key={i} size="sm" className="ring-2 ring-background">
              <AvatarFallback>{i}</AvatarFallback>
            </Avatar>
          ))}
        </div>
        <p className="text-muted-foreground mt-2 text-xs">Led by 1,204 teams on Pro</p>
      </div>
    </div>
  );
}
