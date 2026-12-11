import { ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Card6() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-xs">
        <CardContent>
          <p className="text-muted-foreground text-sm">Monthly revenue</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight">$48,210</p>
          <p className="mt-1 flex items-center gap-1 text-xs text-primary">
            <ArrowUpRight size={14} strokeWidth={2} />
            +14.2% vs last month
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
