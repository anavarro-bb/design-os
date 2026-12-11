import { CheckCircle2, Component, FileCode2, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Trace, TraceCollapsible, TraceCollapsibleContent, TraceCollapsibleTrigger,
  TraceDescription, TraceIcon, TraceLine, TraceTitle,
} from "@/components/ui/trace";

export default function Agent1() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-lg">
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <div>
            <p className="text-sm font-medium">Sync tokens to registry</p>
            <p className="text-muted-foreground text-xs">Run #184 · design-agent</p>
          </div>
          <Badge variant="secondary" className="gap-1">
            <Loader2 size={12} className="animate-spin" />
            Running
          </Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          <Trace>
            <TraceLine>
              <TraceIcon>
                <CheckCircle2 />
              </TraceIcon>
              <TraceTitle>Read current theme tokens</TraceTitle>
              <TraceDescription>32 light, 32 dark</TraceDescription>
            </TraceLine>
            <TraceCollapsible defaultOpen>
              <TraceCollapsibleTrigger>
                <TraceIcon>
                  <Component />
                </TraceIcon>
                <TraceTitle>Regenerate component variants</TraceTitle>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent>
                Button, Badge, Card and Input were rebuilt to use the new 0.625rem radius.
              </TraceCollapsibleContent>
            </TraceCollapsible>
            <TraceLine status="running">
              <TraceIcon>
                <Loader2 className="animate-spin" />
              </TraceIcon>
              <TraceTitle>Writing registry.json</TraceTitle>
            </TraceLine>
          </Trace>
          <div className="bg-muted/40 flex items-center gap-2 rounded-lg border p-3">
            <FileCode2 size={16} strokeWidth={1.75} className="text-muted-foreground" />
            <p className="text-sm">registry.json will publish once this step finishes.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
