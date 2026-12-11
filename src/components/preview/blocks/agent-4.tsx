import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Trace, TraceCollapsible, TraceCollapsibleContent, TraceCollapsibleTrigger, TraceTitle,
} from "@/components/ui/trace";

const REASONING = [
  "The request asks for a rounder pill radius without touching the base 0.625rem scale.",
  "Only the `--radius-full` token needs an override; sm/md/lg stay untouched.",
  "Badge and Button both consume `--radius-full` for their pill variants, so the fix is one token edit.",
];

export default function Agent4() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto flex max-w-lg flex-col gap-3">
        <Trace className="rounded-xl border p-4">
          <TraceCollapsible>
            <TraceCollapsibleTrigger>
              <TraceTitle>Reasoning · 3 steps</TraceTitle>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>
              <ol className="list-decimal space-y-1.5 pl-4">
                {REASONING.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </TraceCollapsibleContent>
          </TraceCollapsible>
        </Trace>
        <Bubble>
          <BubbleContent>
            Updated <code className="font-mono text-xs">--radius-full</code> to 9999px. Badge
            and Button pills are now fully round in both themes.
          </BubbleContent>
        </Bubble>
      </div>
    </div>
  );
}
