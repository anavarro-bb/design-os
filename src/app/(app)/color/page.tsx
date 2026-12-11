"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EditorCanvas } from "@/components/editor/editor-canvas";
import { DocsPage, DocsSection, SpecCard } from "@/components/editor/docs-section";
import { contrastRatio, rate } from "@/lib/contrast";
import { systemVars, useSystem } from "@/lib/system-store";

/** Every text-on-surface pair the system defines. */
const PAIRS: [string, string][] = [
  ["background", "foreground"],
  ["card", "card-foreground"],
  ["popover", "popover-foreground"],
  ["primary", "primary-foreground"],
  ["secondary", "secondary-foreground"],
  ["muted", "muted-foreground"],
  ["accent", "accent-foreground"],
];

const CHART_TOKENS = ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"] as const;

const SIDEBAR_TOKENS = [
  "sidebar",
  "sidebar-foreground",
  "sidebar-primary",
  "sidebar-primary-foreground",
  "sidebar-accent",
  "sidebar-accent-foreground",
  "sidebar-border",
  "sidebar-ring",
] as const;

/** The chroma-0 oklch steps every token above draws its lightness from. */
const NEUTRAL_RAMP = [
  { step: "50", value: "oklch(0.985 0 0)" },
  { step: "100", value: "oklch(0.97 0 0)" },
  { step: "200", value: "oklch(0.922 0 0)" },
  { step: "300", value: "oklch(0.87 0 0)" },
  { step: "400", value: "oklch(0.708 0 0)" },
  { step: "500", value: "oklch(0.556 0 0)" },
  { step: "600", value: "oklch(0.439 0 0)" },
  { step: "700", value: "oklch(0.371 0 0)" },
  { step: "800", value: "oklch(0.269 0 0)" },
  { step: "900", value: "oklch(0.205 0 0)" },
  { step: "950", value: "oklch(0.145 0 0)" },
] as const;

/** One token specimen: a filled swatch, captioned with its live resolved value so overrides show. */
function TokenSwatch({ token, vars, note }: { token: string; vars: CSSProperties; note?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [resolved, setResolved] = useState("");

  useEffect(() => {
    if (ref.current) setResolved(getComputedStyle(ref.current).getPropertyValue(`--${token}`).trim());
  }, [token, vars]);

  return (
    <SpecCard caption={`--${token} · ${resolved}`}>
      <div className="preview w-full p-4" style={vars}>
        <div
          ref={ref}
          className="h-14 w-full rounded-[var(--app-radius-md)] border border-border"
          style={{ backgroundColor: `var(--${token})` }}
          title={note}
        />
      </div>
    </SpecCard>
  );
}

/** "19.79 · AAA" — the pair read against WCAG, as the reference prints it. */
function ContrastCard({
  surface,
  text,
  vars,
}: {
  surface: string;
  text: string;
  vars: Record<string, string>;
}) {
  const surfaceValue = vars[`--${surface}`] ?? "";
  const textValue = vars[`--${text}`] ?? "";
  const ratio = contrastRatio(textValue, surfaceValue);

  return (
    <SpecCard caption={`${surface} / ${text}`}>
      <div
        className="preview grid h-24 w-full place-items-center"
        style={{ backgroundColor: surfaceValue, color: textValue }}
      >
        <span className="font-medium">
          {ratio === null ? "Not checked" : `${ratio.toFixed(2)} · ${rate(ratio)}`}
        </span>
      </div>
    </SpecCard>
  );
}

export default function ColorPage() {
  const { system } = useSystem();
  const vars = systemVars(system, "light");

  return (
    <EditorCanvas>
  <DocsPage>
        <DocsSection
          title="Foreground on background"
          description="Every text-on-surface pair in the system, read against WCAG at the size body copy is set in."
        >
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PAIRS.map(([surface, text]) => (
              <ContrastCard key={text} surface={surface} text={text} vars={vars} />
            ))}
          </div>
        </DocsSection>

        <DocsSection
          title="Base"
          description="The page itself: the ground everything is drawn on and the text that sits on it."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {["background", "foreground"].map((token) => (
              <TokenSwatch
                key={token}
                token={token}
                vars={vars}
                note={`Every field here is fill-defined: a ${token}`}
              />
            ))}
          </div>
        </DocsSection>

        <DocsSection
          title="Card & popover"
          description="Cards and popovers: the raised surfaces and the text they carry."
        >
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {["card", "card-foreground", "popover", "popover-foreground"].map((token) => (
              <TokenSwatch key={token} token={token} vars={vars} />
            ))}
          </div>
        </DocsSection>

        <DocsSection
          title="Primary, secondary, muted & accent"
          description="The four fills that carry actions and emphasis, each with the text written on it."
        >
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              "primary",
              "primary-foreground",
              "secondary",
              "secondary-foreground",
              "muted",
              "muted-foreground",
              "accent",
              "accent-foreground",
            ].map((token) => (
              <TokenSwatch key={token} token={token} vars={vars} />
            ))}
          </div>
          <p className="max-w-[var(--app-page-w-reading)] text-app-fg-subtle">
            Menu items now highlight with primary: accent and accent-foreground follow primary and
            primary-foreground.
          </p>
        </DocsSection>

        <DocsSection title="Destructive" description="Delete actions and error states.">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <TokenSwatch token="destructive" vars={vars} />
          </div>
        </DocsSection>

        <DocsSection title="Border, input, ring" description="Field outlines and the focus ring.">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {["border", "input", "ring"].map((token) => (
              <TokenSwatch key={token} token={token} vars={vars} />
            ))}
          </div>
        </DocsSection>

        <DocsSection
          title="Charts"
          description="The five-series palette charts cycle through."
        >
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
            {CHART_TOKENS.map((token) => (
              <TokenSwatch key={token} token={token} vars={vars} />
            ))}
          </div>
        </DocsSection>

        <DocsSection
          title="Sidebar"
          description="The sidebar's own set, so it can diverge from the page."
        >
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
            {SIDEBAR_TOKENS.map((token) => (
              <TokenSwatch key={token} token={token} vars={vars} />
            ))}
          </div>
        </DocsSection>

        <DocsSection
          title="Base color"
          description="The neutral ramp the style is built on, before any token picks a step from it."
        >
          <SpecCard caption="neutral · 11 steps">
            <div className="flex w-full gap-1 p-4">
              {NEUTRAL_RAMP.map(({ step, value }) => (
                <div
                  key={step}
                  className="h-14 flex-1 rounded-[var(--app-radius-sm)] border border-app-line"
                  style={{ backgroundColor: value }}
                  title={`neutral-${step} · ${value}`}
                />
              ))}
            </div>
          </SpecCard>
        </DocsSection>

        <DocsSection
          title="In context"
          description="The components the palette reaches into, each footer naming the token its style pulls from."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <SpecCard caption="Button · primary">
              <div className="preview flex gap-2 p-6" style={vars}>
                <Button>Save changes</Button>
              </div>
            </SpecCard>
            <SpecCard caption="Button · secondary">
              <div className="preview flex gap-2 p-6" style={vars}>
                <Button variant="secondary">Secondary</Button>
              </div>
            </SpecCard>
            <SpecCard caption="Button · destructive">
              <div className="preview flex gap-2 p-6" style={vars}>
                <Button variant="destructive">Delete account</Button>
              </div>
            </SpecCard>
            <SpecCard caption="Badge · secondary">
              <div className="preview flex gap-2 p-6" style={vars}>
                <Badge variant="secondary">Secondary</Badge>
              </div>
            </SpecCard>
            <SpecCard caption="Badge · destructive">
              <div className="preview flex gap-2 p-6" style={vars}>
                <Badge variant="destructive">Failed</Badge>
              </div>
            </SpecCard>
            <SpecCard caption="Alert · destructive">
              <div className="preview w-full p-6" style={vars}>
                <Alert variant="destructive">
                  <AlertTitle>Something went wrong</AlertTitle>
                  <AlertDescription>The destructive token drives this surface.</AlertDescription>
                </Alert>
              </div>
            </SpecCard>
            <SpecCard caption="Card · card" className="md:col-span-2">
              <div className="preview w-full p-6" style={vars}>
                <Card>
                  <CardHeader>
                    <CardTitle>Card surface</CardTitle>
                    <CardDescription>Reaches for the card and card-foreground tokens.</CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </SpecCard>
          </div>
        </DocsSection>
      </DocsPage>
    </EditorCanvas>
  );
}
