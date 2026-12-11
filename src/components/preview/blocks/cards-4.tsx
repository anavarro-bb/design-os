import { CircleCheck, Clock, PauseCircle } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

const JOBS = [
  { name: "Export to shadcn registry", status: "Complete", icon: CircleCheck, owner: "IN" },
  { name: "Lint contrast on dark tokens", status: "Running", icon: Clock, owner: "MW" },
  { name: "Sync ProBlocks to staging", status: "Paused", icon: PauseCircle, owner: "SL" },
];

export default function Cards4() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-md space-y-3">
        {JOBS.map((j) => (
          <Card key={j.name}>
            <CardContent className="flex items-center gap-3">
              <j.icon
                size={18}
                strokeWidth={1.75}
                className={
                  j.status === "Complete"
                    ? "text-primary"
                    : j.status === "Running"
                      ? "text-primary"
                      : "text-muted-foreground"
                }
              />
              <div className="flex-1">
                <p className="text-sm font-medium">{j.name}</p>
                <p className="text-muted-foreground text-xs">{j.status}</p>
              </div>
              <Avatar size="sm">
                <AvatarFallback>{j.owner}</AvatarFallback>
              </Avatar>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
