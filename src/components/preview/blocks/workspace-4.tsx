import { CheckCircle2, Loader2 } from "lucide-react";
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble";
import { Trace, TraceDescription, TraceIcon, TraceLine, TraceTitle } from "@/components/ui/trace";

export default function Workspace4() {
  return (
    <div className="grid h-[20rem] grid-cols-[1fr_220px] overflow-hidden rounded-xl border">
      <div className="flex flex-col justify-end p-3">
        <BubbleGroup className="gap-2">
          <Bubble variant="muted" align="start">
            <BubbleContent>Audit the color contrast on every button variant.</BubbleContent>
          </Bubble>
          <Bubble align="end">
            <BubbleContent>Running the audit now — tracking progress on the right.</BubbleContent>
          </Bubble>
        </BubbleGroup>
      </div>
      <div className="border-l p-3">
        <p className="mb-2 text-xs font-medium">Agent trace</p>
        <Trace>
          <TraceLine>
            <TraceIcon>
              <CheckCircle2 />
            </TraceIcon>
            <TraceTitle>Default button</TraceTitle>
            <TraceDescription>4.8:1 · pass</TraceDescription>
          </TraceLine>
          <TraceLine>
            <TraceIcon>
              <CheckCircle2 />
            </TraceIcon>
            <TraceTitle>Outline button</TraceTitle>
            <TraceDescription>5.1:1 · pass</TraceDescription>
          </TraceLine>
          <TraceLine status="running">
            <TraceIcon>
              <Loader2 className="animate-spin" />
            </TraceIcon>
            <TraceTitle>Ghost button</TraceTitle>
          </TraceLine>
        </Trace>
      </div>
    </div>
  );
}
