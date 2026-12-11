import { CheckCircle2, Database, FileSearch, Terminal, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";

const CALLS = [
  { icon: FileSearch, name: "read_file", args: "tokens/colors.css", status: "done" as const },
  { icon: Database, name: "query_registry", args: "component=\"button\"", status: "done" as const },
  { icon: Terminal, name: "run_build", args: "pnpm build --filter=tokens", status: "error" as const },
];

const STATUS_STYLE = {
  done: { icon: CheckCircle2, label: "Success", variant: "secondary" as const },
  error: { icon: XCircle, label: "Failed", variant: "destructive" as const },
};

export default function Agent2() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-lg rounded-xl border p-4">
        <p className="mb-3 text-sm font-medium">Tool calls · 3</p>
        <ItemGroup>
          {CALLS.map((call) => {
            const status = STATUS_STYLE[call.status];
            const StatusIcon = status.icon;
            return (
              <Item key={call.name} variant="outline" size="sm">
                <ItemMedia variant="icon">
                  <call.icon size={16} strokeWidth={1.75} className="text-muted-foreground" />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle className="font-mono text-xs">{call.name}()</ItemTitle>
                  <ItemDescription className="font-mono">{call.args}</ItemDescription>
                </ItemContent>
                <Badge variant={status.variant} className="gap-1">
                  <StatusIcon size={12} />
                  {status.label}
                </Badge>
              </Item>
            );
          })}
        </ItemGroup>
      </div>
    </div>
  );
}
