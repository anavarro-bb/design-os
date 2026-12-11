"use client";

import { EditorCanvas } from "@/components/editor/editor-canvas";
import { DocsPage, DocsSection, SpecCard } from "@/components/editor/docs-section";
import { composeShadow, SHADOW_STEPS } from "@/components/shell/panels/shadow-panel";
import { systemVars, useSystem } from "@/lib/system-store";

/** The elevated specimen: a plain surface carrying the given box-shadow. */
function Surface({ shadow }: { shadow: string }) {
  return (
    <div className="grid h-24 w-full place-items-center p-6">
      <div
        className="h-14 w-[70%] rounded-[var(--app-radius-lg)] border border-app-line bg-app-surface"
        style={{ boxShadow: shadow }}
      />
    </div>
  );
}

export default function ShadowPage() {
  const { system } = useSystem();
  const vars = systemVars(system, "light");

  return (
    <EditorCanvas>
  <DocsPage>
        <DocsSection
          title="Shadow seed"
          description="The one set of values every shadow in the scale derives from."
        >
          <SpecCard caption={`--shadow · ${composeShadow(system)}`}>
            <Surface shadow={composeShadow(system)} />
          </SpecCard>
        </DocsSection>

        <DocsSection
          title="Shadow scale"
          description="Every step the seed derives, from the faintest lift to the deepest."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {SHADOW_STEPS.map(({ token, factor }) => (
              <SpecCard key={token} caption={`${token} · ${composeShadow(system, factor)}`}>
                <Surface shadow={composeShadow(system, factor)} />
              </SpecCard>
            ))}
          </div>
        </DocsSection>

        <DocsSection
          title="In context"
          description="The surfaces the scale lifts, each footer naming the step its elevation reaches for."
        >
          <div className="grid gap-4">
            <SpecCard caption="Card · shadow-sm">
              <div className="preview w-full p-6" style={vars}>
                <div
                  className="rounded-xl border bg-card p-4 text-sm text-card-foreground"
                  style={{ boxShadow: composeShadow(system, 1.5) }}
                >
                  A card lifts off the canvas with a soft, close shadow.
                </div>
              </div>
            </SpecCard>
            <SpecCard caption="Popover · shadow-md">
              <div className="preview w-full p-6" style={vars}>
                <div
                  className="w-64 rounded-lg border bg-popover p-3 text-sm text-popover-foreground"
                  style={{ boxShadow: composeShadow(system, 2.5) }}
                >
                  A popover floats above the page with a mid-weight shadow.
                </div>
              </div>
            </SpecCard>
            <SpecCard caption="Dialog · shadow-lg">
              <div className="preview w-full p-6" style={vars}>
                <div
                  className="w-72 rounded-xl border bg-popover p-4 text-sm text-popover-foreground"
                  style={{ boxShadow: composeShadow(system, 4) }}
                >
                  A dialog sits highest in the stack, with the deepest shadow.
                </div>
              </div>
            </SpecCard>
          </div>
        </DocsSection>
      </DocsPage>
    </EditorCanvas>
  );
}
