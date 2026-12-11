"use client";

import { useState } from "react";
import { EditorCanvas } from "@/components/editor/editor-canvas";
import { DocsPage, DocsSection, SpecCard } from "@/components/editor/docs-section";
import { TRACKING_STEPS, TYPE_SCALE, pxFromRem } from "@/components/shell/panels/typography-panel";
import { fontFamily } from "@/lib/fonts-manifest";
import { DEFAULT_SYSTEM, useSystem } from "@/lib/system-store";

/** One font slot, set in its own family so the specimen renders the real typeface. */
function FontSpecimen({ family }: { family: string }) {
  return (
    <div className="grid h-24 w-full place-items-center p-6">
      <span className="text-3xl text-app-fg" style={{ fontFamily: `${family}, sans-serif` }}>
        Ag Qq Zz
      </span>
    </div>
  );
}

/** One size step, rendered at its resolved font size and line height. */
function SizeSpecimen({ family, sizeRem, lineHeightRem }: { family: string; sizeRem: number; lineHeightRem: number }) {
  return (
    <div className="flex w-full items-center p-6">
      <span
        className="text-app-fg"
        style={{ fontFamily: `${family}, sans-serif`, fontSize: `${sizeRem}rem`, lineHeight: `${lineHeightRem}rem` }}
      >
        The quick fox
      </span>
    </div>
  );
}

/** One tracking step, rendered at its resolved letter spacing. */
function TrackingSpecimen({ family, tracking }: { family: string; tracking: number }) {
  return (
    <div className="flex w-full items-center justify-center p-6">
      <span
        className="text-lg text-app-fg"
        style={{ fontFamily: `${family}, sans-serif`, letterSpacing: `${tracking}em` }}
      >
        LETTER SPACING
      </span>
    </div>
  );
}

/** Two differently-sized lines, aligned on align-items: last baseline instead of their boxes. */
function BaselineSpecimen({ family }: { family: string }) {
  return (
    <div
      className="flex h-24 w-full items-baseline-last justify-center gap-2 p-6"
      style={{ fontFamily: `${family}, sans-serif` }}
    >
      <span className="text-4xl text-app-fg">Aa</span>
      <span className="text-lg text-app-fg">Aa</span>
      <span className="text-xs text-app-fg">Aa</span>
    </div>
  );
}

/** The same line, set to each text-align value. */
function AlignSpecimen({ family }: { family: string }) {
  return (
    <div className="grid h-24 w-full gap-1 p-6 text-sm text-app-fg" style={{ fontFamily: `${family}, sans-serif` }}>
      <p className="text-left">Left</p>
      <p className="text-center">Center</p>
      <p className="text-right">Right</p>
    </div>
  );
}

export default function TypographyPage() {
  const { system, update } = useSystem();
  const [morePadding, setMorePadding] = useState(false);
  const weightChanged = system.fontWeight !== DEFAULT_SYSTEM.fontWeight;

  return (
    <EditorCanvas>
  <DocsPage>
        <DocsSection
          title="Font family"
          description="The three font slots that drive every typeface in the system."
        >
          <div className="grid gap-4 md:grid-cols-3">
            <SpecCard caption={`--font-sans · ${fontFamily(system.bodyFont)} · Sans serif`}>
              <FontSpecimen family={fontFamily(system.bodyFont)} />
            </SpecCard>
            <SpecCard caption={`--font-heading · ${fontFamily(system.headingFont)}`}>
              <FontSpecimen family={fontFamily(system.headingFont)} />
            </SpecCard>
            <SpecCard caption={`--font-mono · ${fontFamily(system.monoFont)} · Monospace`}>
              <FontSpecimen family={fontFamily(system.monoFont)} />
            </SpecCard>
          </div>
          <p className="max-w-[var(--app-page-w-reading)] text-app-fg-subtle">
            Only the heading slot can inherit; this slot has no font. The mono slot never inherits — boxy and sharp,
            built for code.
          </p>
        </DocsSection>

        <DocsSection
          title="Type scale"
          description="Every text size the system ships, with its resolved pixel size and line height."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {TYPE_SCALE.map(({ token, sizeRem, lineHeightRem }) => (
              <SpecCard
                key={token}
                caption={`${token} · ${pxFromRem(sizeRem)}px / ${pxFromRem(lineHeightRem)}px`}
              >
                <SizeSpecimen family={fontFamily(system.bodyFont)} sizeRem={sizeRem} lineHeightRem={lineHeightRem} />
              </SpecCard>
            ))}
          </div>
        </DocsSection>

        <DocsSection
          title="Letter spacing"
          description="Tracking steps derived from the one base value, from tightest to widest."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {TRACKING_STEPS.map(({ token, offset }) => {
              const em = +(system.tracking + offset).toFixed(4);
              return (
                <SpecCard key={token} caption={`${token} · ${em}em`}>
                  <TrackingSpecimen family={fontFamily(system.bodyFont)} tracking={em} />
                </SpecCard>
              );
            })}
          </div>
        </DocsSection>

        <DocsSection
          title="Baseline and alignment"
          description="How lines line up with each other, and how a block of text lines up with itself."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <SpecCard caption="Last baseline">
              <BaselineSpecimen family={fontFamily(system.bodyFont)} />
            </SpecCard>
            <SpecCard caption="Text alignment">
              <AlignSpecimen family={fontFamily(system.bodyFont)} />
            </SpecCard>
          </div>
        </DocsSection>

        <DocsSection
          title="Font weight"
          description="The system's base weight, with a way back to Tailwind's own default."
        >
          <div className="overflow-hidden rounded-[var(--app-radius-lg)] border border-app-line bg-app-surface">
            <div className="grid min-h-24 place-items-center bg-app-surface-sunken p-6">
              <span
                className="text-3xl text-app-fg"
                style={{ fontFamily: `${fontFamily(system.bodyFont)}, sans-serif`, fontWeight: system.fontWeight }}
              >
                Font weight {system.fontWeight}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-app-line px-3 py-2 font-app-mono text-app-fg-muted">
              {weightChanged ? (
                <>
                  <span>Overridden from font-normal (400).</span>
                  <button
                    type="button"
                    onClick={() => update({ fontWeight: DEFAULT_SYSTEM.fontWeight })}
                    className="rounded-[var(--app-radius-md)] bg-app-surface-sunken px-2 py-1 text-app-fg hover:bg-app-surface-hover"
                  >
                    Tailwind&apos;s weight again
                  </button>
                </>
              ) : (
                <span>No change yet</span>
              )}
            </div>
          </div>
        </DocsSection>

        <DocsSection
          title="In context"
          description="The three slots and the tracking value, working together in real copy."
        >
          <SpecCard caption="Heading, body copy and inline code, set with the chosen fonts.">
            <div className={`preview w-full ${morePadding ? "p-10" : "p-6"}`}>
              <div className="flex flex-col gap-2">
                <h3 className="font-heading text-2xl font-semibold">Design systems, systemized.</h3>
                <p className="text-sm text-muted-foreground">
                  Every token here feeds the same scale the components read from — change the base value and the
                  whole surface follows, down to{" "}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">inline code</code>.
                </p>
                <button
                  type="button"
                  onClick={() => setMorePadding((value) => !value)}
                  className="w-fit text-xs text-muted-foreground underline underline-offset-4"
                >
                  {morePadding ? "Less padding" : "More padding"}
                </button>
              </div>
            </div>
          </SpecCard>
        </DocsSection>
      </DocsPage>
    </EditorCanvas>
  );
}
