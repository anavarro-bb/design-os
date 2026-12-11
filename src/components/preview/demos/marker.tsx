import { CheckCircle2, GitCommitHorizontal, Palette } from "lucide-react";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function MarkerDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Variants">
        <div className="w-full max-w-md space-y-3">
          <Marker>
            <MarkerIcon>
              <CheckCircle2 />
            </MarkerIcon>
            <MarkerContent>Registry exported</MarkerContent>
          </Marker>
          <Marker variant="separator">
            <MarkerContent>Today</MarkerContent>
          </Marker>
          <Marker variant="border">
            <MarkerContent>Tokens changed by the agent</MarkerContent>
          </Marker>
        </div>
      </VariantRow>
      <VariantRow title="Default">
        <div className="w-full max-w-md">
          <Marker variant="default">
            <MarkerIcon>
              <CheckCircle2 />
            </MarkerIcon>
            <MarkerContent>Draft saved automatically</MarkerContent>
          </Marker>
        </div>
      </VariantRow>
      <VariantRow title="With icons">
        <div className="w-full max-w-md space-y-3">
          <Marker>
            <MarkerIcon>
              <GitCommitHorizontal />
            </MarkerIcon>
            <MarkerContent>3 components regenerated</MarkerContent>
          </Marker>
          <Marker>
            <MarkerIcon>
              <Palette />
            </MarkerIcon>
            <MarkerContent>Base color switched to Zinc</MarkerContent>
          </Marker>
        </div>
      </VariantRow>
      <VariantRow title="In context">
        <div className="w-full max-w-md space-y-3 rounded-lg border p-4">
          <Marker variant="separator">
            <MarkerContent>Yesterday</MarkerContent>
          </Marker>
          <Marker>
            <MarkerIcon>
              <CheckCircle2 />
            </MarkerIcon>
            <MarkerContent>Radius updated to 0.625rem</MarkerContent>
          </Marker>
          <Marker variant="border">
            <MarkerContent>Primary token overridden for dark mode</MarkerContent>
          </Marker>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
