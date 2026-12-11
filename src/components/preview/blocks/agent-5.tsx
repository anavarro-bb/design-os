import { Loader2 } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const AGENTS = [
  { name: "Tokens agent", task: "Normalizing color scales across 3 themes.", status: "done" as const, initials: "TK" },
  { name: "Docs agent", task: "Writing usage notes for new Combobox block.", status: "running" as const, initials: "DC" },
  { name: "QA agent", task: "Checking contrast ratios on dark surfaces.", status: "queued" as const, initials: "QA" },
];

const STATUS_LABEL = { done: "Done", running: "Running", queued: "Queued" } as const;
const STATUS_VARIANT = { done: "secondary", running: "default", queued: "outline" } as const;

export default function Agent5() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-3">
        {AGENTS.map((agent) => (
          <Card key={agent.name}>
            <CardContent className="flex flex-col gap-3 p-4">
              <div className="flex items-center gap-2">
                <Avatar size="sm">
                  <AvatarFallback>{agent.initials}</AvatarFallback>
                </Avatar>
                <p className="text-sm font-medium">{agent.name}</p>
              </div>
              <p className="text-muted-foreground text-sm">{agent.task}</p>
              <Badge variant={STATUS_VARIANT[agent.status]} className="w-fit gap-1">
                {agent.status === "running" && <Loader2 size={12} className="animate-spin" />}
                {STATUS_LABEL[agent.status]}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
