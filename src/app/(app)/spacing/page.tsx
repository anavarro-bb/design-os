"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EditorCanvas } from "@/components/editor/editor-canvas";
import { DocsPage, DocsSection, SpecCard } from "@/components/editor/docs-section";
import { systemVars, useSystem } from "@/lib/system-store";

/** Steps the base spacing value multiplies, matching Tailwind's space-N scale. */
const SPACING_STEPS = [0.5, 1, 1.5, 2, 3, 4, 6, 8, 12, 16] as const;

const spacingPx = (rem: number) => Math.round(rem * 16);

/** The spacing specimen: a single bar whose width is the computed rem value. */
function Bar({ width }: { width: string }) {
  return (
    <div className="flex h-24 w-full items-center p-6">
      <div className="h-6 rounded-[2px] bg-app-fg" style={{ width }} />
    </div>
  );
}

export default function SpacingPage() {
  const { system } = useSystem();
  const vars = systemVars(system, "light");

  return (
    <EditorCanvas>
  <DocsPage>
        <DocsSection
          title="Base value"
          description="The one value every spacing step multiplies, from a hairline gap to a full section."
        >
          <SpecCard caption={`--spacing · ${spacingPx(system.spacing)}px`}>
            <Bar width={`${system.spacing}rem`} />
          </SpecCard>
        </DocsSection>

        <DocsSection
          title="Spacing scale"
          description="Every step the base value reaches, from the tightest gap to the widest."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {SPACING_STEPS.map((step) => {
              const rem = +(system.spacing * step).toFixed(3);
              return (
                <SpecCard key={step} caption={`space-${step} · ${spacingPx(rem)}px`}>
                  <Bar width={`${rem}rem`} />
                </SpecCard>
              );
            })}
          </div>
        </DocsSection>

        <DocsSection
          title="In context"
          description="The gap between stacked items and the padding inside a card, each reaching for a step on the scale."
        >
          <div className="grid gap-4">
            <SpecCard caption="Stack · gap-4">
              <div className="preview flex w-full flex-col gap-4 p-6" style={vars}>
                <Button>Save changes</Button>
                <Button variant="outline">Cancel</Button>
              </div>
            </SpecCard>
            <SpecCard caption="Row · gap-2">
              <div className="preview flex w-full items-center gap-2 p-6" style={vars}>
                <Input placeholder="Search projects" />
                <Button>Search</Button>
              </div>
            </SpecCard>
            <SpecCard caption="Card · p-6">
              <div className="preview w-full p-6" style={vars}>
                <div className="rounded-xl border bg-card p-6 text-sm text-card-foreground">
                  A card reaches for the largest padding step.
                </div>
              </div>
            </SpecCard>
          </div>
        </DocsSection>
      </DocsPage>
    </EditorCanvas>
  );
}
