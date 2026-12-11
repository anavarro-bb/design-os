import { CheckCircle2, Component, Loader2 } from "lucide-react";
import {
  Trace, TraceCollapsible, TraceCollapsibleContent, TraceCollapsibleTrigger, TraceDescription,
  TraceIcon, TraceLine, TraceTitle,
} from "@/components/ui/trace";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function TraceDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Steps">
        <Trace className="w-full max-w-md">
          <TraceLine>
            <TraceIcon>
              <CheckCircle2 />
            </TraceIcon>
            <TraceTitle>Read current tokens</TraceTitle>
            <TraceDescription>32 light, 32 dark</TraceDescription>
          </TraceLine>
          <TraceLine>
            <TraceIcon>
              <Component />
            </TraceIcon>
            <TraceTitle>Generate variants</TraceTitle>
            <TraceDescription>Button, Badge, Card</TraceDescription>
          </TraceLine>
        </Trace>
      </VariantRow>
      <VariantRow title="Status">
        <Trace className="w-full max-w-md">
          <TraceLine status="running">
            <TraceIcon>
              <Loader2 className="animate-spin" />
            </TraceIcon>
            <TraceTitle>Exporting registry.json</TraceTitle>
          </TraceLine>
          <TraceLine status="pending">
            <TraceTitle>Publish to CDN</TraceTitle>
          </TraceLine>
          <TraceLine status="error">
            <TraceTitle>Sync with ProBlocks failed</TraceTitle>
          </TraceLine>
        </Trace>
      </VariantRow>
      <VariantRow title="Collapsible">
        <Trace className="w-full max-w-md">
          <TraceCollapsible defaultOpen>
            <TraceCollapsibleTrigger>
              <TraceTitle>3 components regenerated</TraceTitle>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>
              Button, Badge and Card were rebuilt after the radius change.
            </TraceCollapsibleContent>
          </TraceCollapsible>
        </Trace>
      </VariantRow>
      <VariantRow title="In context">
        <div className="w-full max-w-md rounded-lg border p-4">
          <p className="mb-3 text-sm font-medium">Export run</p>
          <Trace>
            <TraceLine>
              <TraceIcon>
                <CheckCircle2 />
              </TraceIcon>
              <TraceTitle>Read current tokens</TraceTitle>
              <TraceDescription>0.3s</TraceDescription>
            </TraceLine>
            <TraceLine status="running">
              <TraceIcon>
                <Loader2 className="animate-spin" />
              </TraceIcon>
              <TraceTitle>Writing registry.json</TraceTitle>
            </TraceLine>
          </Trace>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
