"use client";

import type * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Bell, Check, ChevronRight, CircleAlert, Copy, Download, Heart, House, Search,
  Settings, Star, Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EditorCanvas } from "@/components/editor/editor-canvas";
import { DocsPage, DocsSection, SpecCard } from "@/components/editor/docs-section";
import { ICON_CONCEPTS, ICON_SETS, INSTALLED_ICON_SETS } from "@/lib/icon-sets-manifest";
import { useSystem } from "@/lib/system-store";
import {
  HUGEICONS_GLYPHS, LUCIDE_GLYPHS, PHOSPHOR_GLYPHS, REMIXICON_GLYPHS, TABLER_GLYPHS,
} from "@/lib/icon-registry";

const SAMPLE = [House, Search, Bell, Settings, Star, Heart, Check, ChevronRight, Copy, Download, Trash2, CircleAlert];
const SIZES = [14, 16, 20, 24];
const STROKES = [1, 1.5, 2, 2.5];

const NOT_INSTALLED_MESSAGE = "Not installed in this system.";

// The manifest's icon name is the real export name of each installed package.
// icon-registry.ts imports those names explicitly, one per glyph, because this
// page resolves them by string and a namespace import would bundle the whole
// library — @hugeicons/core-free-icons alone is 14,890 exports.
type StrokeGlyph = React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
type TablerGlyph = React.ComponentType<{ size?: number; stroke?: number; className?: string }>;
type WeightGlyph = React.ComponentType<{ size?: number; weight?: string; className?: string }>;
type PlainGlyph = React.ComponentType<{ size?: number; className?: string }>;

function InstalledGlyph({ set, name, weight }: { set: string; name: string; weight: string }) {
  if (set === "lucide") {
    const Icon = LUCIDE_GLYPHS[name] as StrokeGlyph | undefined;
    return Icon ? <Icon size={16} strokeWidth={1.5} className="text-app-fg" /> : null;
  }
  if (set === "tabler") {
    const Icon = TABLER_GLYPHS[name] as TablerGlyph | undefined;
    return Icon ? <Icon size={16} stroke={1.5} className="text-app-fg" /> : null;
  }
  if (set === "hugeicons") {
    // Hugeicons ships icon data, not components: one renderer draws any of them.
    const data = HUGEICONS_GLYPHS[name];
    return data ? (
      <HugeiconsIcon
        icon={data as never}
        size={16}
        strokeWidth={1.5}
        className="text-app-fg"
      />
    ) : null;
  }
  if (set === "phosphor") {
    // Phosphor has no stroke width; the system picks a weight instead.
    const Icon = PHOSPHOR_GLYPHS[name] as WeightGlyph | undefined;
    return Icon ? <Icon size={16} weight={weight} className="text-app-fg" /> : null;
  }
  if (set === "remixicon") {
    // Remix Icon draws filled and line variants, so the name carries the weight.
    const Icon = REMIXICON_GLYPHS[name] as PlainGlyph | undefined;
    return Icon ? <Icon size={16} className="text-app-fg" /> : null;
  }
  return null;
}

export default function IconsPage() {
  const { system } = useSystem();

  return (
    <EditorCanvas>
  <DocsPage>
        <DocsSection
          title="Icon set"
          description="The set every component reaches for, rendered at the system's size and stroke."
        >
          <SpecCard caption={`icons · ${system.icons}`}>
            <div className="flex flex-wrap items-center justify-center gap-4 p-6">
              {SAMPLE.map((Icon, i) => (
                <Icon key={i} size={20} strokeWidth={1.5} className="text-foreground" />
              ))}
            </div>
          </SpecCard>
        </DocsSection>

        <DocsSection
          title="Icon size"
          description="Each step an icon slot can take, from inline text to a standalone control."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {SIZES.map((size) => (
              <SpecCard key={size} caption={`icon · ${size}px`}>
                <div className="flex items-center justify-center gap-4 p-6">
                  <House size={size} strokeWidth={1.5} />
                  <Search size={size} strokeWidth={1.5} />
                  <Settings size={size} strokeWidth={1.5} />
                </div>
              </SpecCard>
            ))}
          </div>
        </DocsSection>

        <DocsSection
          title="Icon stroke width"
          description="How heavy the line reads next to the body text it sits beside."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {STROKES.map((stroke) => (
              <SpecCard key={stroke} caption={`stroke · ${stroke}`}>
                <div className="flex items-center justify-center gap-4 p-6">
                  <House size={24} strokeWidth={stroke} />
                  <Star size={24} strokeWidth={stroke} />
                  <Bell size={24} strokeWidth={stroke} />
                </div>
              </SpecCard>
            ))}
          </div>
          <p className="max-w-[var(--app-page-w-reading)] text-app-fg-subtle">
            Kept its own stroke widths. Saved on the icon&apos;s own rule.
          </p>
        </DocsSection>

        <DocsSection
          title="Across sets"
          description="Every concept the system can target, named by each set. Installed sets render the glyph; the rest show the name they would use."
        >
          <div className="overflow-x-auto rounded-[var(--app-radius-lg)] border border-app-line bg-app-surface">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-app-line">
                  <th className="px-3 py-2 font-[var(--app-weight-strong)] text-app-fg">
                    Concept
                  </th>
                  {ICON_SETS.map((set) => {
                    const installed = (INSTALLED_ICON_SETS as readonly string[]).includes(set);
                    return (
                      <th
                        key={set}
                        className="px-3 py-2 font-[var(--app-weight-strong)] text-app-fg"
                      >
                        {set}
                        {!installed && (
                          <span className="ml-1 block font-[var(--app-weight-normal)] text-app-fg-subtle">
                            {NOT_INSTALLED_MESSAGE}
                          </span>
                        )}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {ICON_CONCEPTS.map(({ concept, names }) => (
                  <tr key={concept} className="border-b border-app-line-subtle last:border-b-0">
                    <td className="px-3 py-1.5 text-app-fg">{concept}</td>
                    {ICON_SETS.map((set) => {
                      const name = names[set];
                      const installed = (INSTALLED_ICON_SETS as readonly string[]).includes(set);
                      return (
                        <td key={set} className="px-3 py-1.5">
                          {!name ? null : installed ? (
                            <InstalledGlyph set={set} name={name} weight={system.phosphorWeight} />
                          ) : (
                            <span className="font-app-mono text-app-fg-subtle">{name}</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-app-fg-subtle">
            {ICON_CONCEPTS.length} concepts are mapped across {ICON_SETS.length} sets.
          </p>
          <p className="max-w-[var(--app-page-w-reading)] text-app-fg-subtle">
            A row with no glyph, whose label still lines up.
          </p>
        </DocsSection>

        <DocsSection
          title="In context"
          description="Icons inside the controls that carry them, at the sizes those controls set."
        >
          <SpecCard caption="Button · icon slot">
            <div className="preview flex flex-wrap items-center gap-2 p-6">
              <Button>
                <Download />
                Export registry
              </Button>
              <Button variant="outline">
                <Copy />
                Copy JSON
              </Button>
              <Button variant="ghost" size="icon" aria-label="Settings">
                <Settings />
              </Button>
              <Button variant="destructive" size="icon" aria-label="Delete">
                <Trash2 />
              </Button>
            </div>
          </SpecCard>
          <SpecCard caption="Input · leading icon">
            <div className="preview w-full p-6">
              <div className="relative">
                <Search
                  size={16}
                  strokeWidth={1.5}
                  className="text-muted-foreground absolute top-1/2 left-3 -translate-y-1/2"
                />
                <Input className="pl-9" placeholder="Search components" />
              </div>
            </div>
          </SpecCard>
        </DocsSection>
      </DocsPage>
    </EditorCanvas>
  );
}
