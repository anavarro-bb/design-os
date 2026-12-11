import { CheckCircle2, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Trace, TraceIcon, TraceLine, TraceTitle } from "@/components/ui/trace";

export default function Agent6() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-lg rounded-xl border p-5">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm font-medium">Generating component variants</p>
          <p className="text-muted-foreground text-xs tabular-nums">3 / 5</p>
        </div>
        <Progress value={60} className="mb-5" />
        <Trace>
          <TraceLine>
            <TraceIcon>
              <CheckCircle2 />
            </TraceIcon>
            <TraceTitle>Button variants</TraceTitle>
          </TraceLine>
          <TraceLine>
            <TraceIcon>
              <CheckCircle2 />
            </TraceIcon>
            <TraceTitle>Badge variants</TraceTitle>
          </TraceLine>
          <TraceLine status="running">
            <TraceIcon>
              <Loader2 className="animate-spin" />
            </TraceIcon>
            <TraceTitle>Card variants</TraceTitle>
          </TraceLine>
          <TraceLine status="pending">
            <TraceTitle>Input variants</TraceTitle>
          </TraceLine>
          <TraceLine status="pending">
            <TraceTitle>Publish to registry</TraceTitle>
          </TraceLine>
        </Trace>
      </div>
    </div>
  );
}
