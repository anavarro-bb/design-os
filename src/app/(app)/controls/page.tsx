"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { EditorCanvas } from "@/components/editor/editor-canvas";
import { DocsPage, DocsSection, SpecCard } from "@/components/editor/docs-section";
import { systemVars, useSystem } from "@/lib/system-store";

const controlPx = (rem: number) => Math.round(rem * 16);

/** The control-height specimen: a block whose height is the computed rem value. */
function HeightBlock({ height }: { height: string }) {
  return (
    <div className="flex h-24 w-full items-center justify-center p-6">
      <div
        className="w-32 rounded-[var(--app-radius-md)] border border-app-line bg-app-surface"
        style={{ height }}
      />
    </div>
  );
}

/** Measures the rendered height of its single child, so the caption can claim a real px value. */
function SizeCard({ label, vars, children }: { label: string; vars: React.CSSProperties; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [px, setPx] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current?.firstElementChild as HTMLElement | null;
    if (el) setPx(Math.round(parseFloat(getComputedStyle(el).height)));
  }, []);

  return (
    <SpecCard caption={`${label} · ${px ?? "–"}px`}>
      <div ref={ref} className="preview grid w-full place-items-center p-6" style={vars}>
        {children}
      </div>
    </SpecCard>
  );
}

export default function ControlsPage() {
  const { system } = useSystem();
  const vars = systemVars(system, "light");

  return (
    <EditorCanvas>
  <DocsPage>
        <p className="text-app-fg-subtle">Buttons, overlays and shortcuts</p>
        <DocsSection
          title="Control height"
          description="The one value the default control size reaches for, across buttons, inputs and selects."
        >
          <SpecCard caption={`--control-h · ${controlPx(system.controlHeight)}px`}>
            <HeightBlock height={`${system.controlHeight}rem`} />
          </SpecCard>
        </DocsSection>

        <DocsSection
          title="Sizes"
          description="The real controls at each size, each footer naming its resolved rendered height."
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <SizeCard label="Button sm" vars={vars}>
              <Button size="sm">Save</Button>
            </SizeCard>
            <SizeCard label="Button default" vars={vars}>
              <Button>Save</Button>
            </SizeCard>
            <SizeCard label="Button lg" vars={vars}>
              <Button size="lg">Save</Button>
            </SizeCard>
            <SizeCard label="Button icon" vars={vars}>
              <Button size="icon" aria-label="Search">
                <Search />
              </Button>
            </SizeCard>
            <SizeCard label="Input default" vars={vars}>
              <Input placeholder="Search projects" />
            </SizeCard>
            <SizeCard label="Select sm" vars={vars}>
              <Select defaultValue="draft">
                <SelectTrigger size="sm">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="live">Live</SelectItem>
                </SelectContent>
              </Select>
            </SizeCard>
            <SizeCard label="Select default" vars={vars}>
              <Select defaultValue="draft">
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="live">Live</SelectItem>
                </SelectContent>
              </Select>
            </SizeCard>
            <SizeCard label="Badge default" vars={vars}>
              <Badge>Active</Badge>
            </SizeCard>
            <SpecCard caption="The Spinner is the kit spinner.">
              <div className="preview grid w-full place-items-center p-6" style={vars}>
                <Spinner />
              </div>
            </SpecCard>
          </div>
          <p className="max-w-[var(--app-page-w-reading)] text-app-fg-subtle">
            The Spinner is the kit spinner again: its icon was removed.
          </p>
        </DocsSection>

        <DocsSection
          title="Overlays"
          description="Anchored positioning for product tours, coach marks and custom popovers."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <SpecCard caption="Popover · anchored">
              <div className="preview flex w-full items-center justify-center p-10" style={vars}>
                <Popover>
                  <PopoverTrigger render={<Button variant="outline">Start tour</Button>} />
                  <PopoverContent className="w-64">
                    <PopoverHeader>
                      <PopoverTitle>Step 1 of 4</PopoverTitle>
                      <PopoverDescription>This is your project switcher.</PopoverDescription>
                    </PopoverHeader>
                  </PopoverContent>
                </Popover>
              </div>
            </SpecCard>
            <SpecCard caption="Tooltip · hover">
              <div className="preview flex w-full items-center justify-center p-10" style={vars}>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger render={<Button variant="outline">Hover me</Button>} />
                    <TooltipContent>Copy the registry JSON</TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </SpecCard>
          </div>
          <SpecCard caption="Shortcut · Kbd">
            <div className="preview flex w-full items-center justify-center gap-2 p-6" style={vars}>
              <KbdGroup>
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </KbdGroup>
            </div>
          </SpecCard>
        </DocsSection>

        <DocsSection
          title="In context"
          description="A form row combining an input, a select and a button, at two of the sizes above."
        >
          <div className="grid gap-4">
            <SpecCard caption="Form row · default">
              <div className="preview flex w-full items-center gap-2 p-6" style={vars}>
                <Input placeholder="Project name" />
                <Select defaultValue="draft">
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="live">Live</SelectItem>
                  </SelectContent>
                </Select>
                <Button>Save</Button>
              </div>
            </SpecCard>
            <SpecCard caption="Form row · sm">
              <div className="preview flex w-full items-center gap-2 p-6" style={vars}>
                <Input placeholder="Project name" />
                <Select defaultValue="draft">
                  <SelectTrigger size="sm">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="live">Live</SelectItem>
                  </SelectContent>
                </Select>
                <Button size="sm">Save</Button>
              </div>
            </SpecCard>
          </div>
        </DocsSection>
      </DocsPage>
    </EditorCanvas>
  );
}
