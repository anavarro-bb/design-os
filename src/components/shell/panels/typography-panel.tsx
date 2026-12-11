"use client";

import { useState } from "react";
import {
  CollapsibleSection,
  PanelRow,
  PanelSection,
  ResettableRow,
  TokenField,
} from "./primitives";
import { FONTS, isInstalled } from "@/lib/fonts-manifest";
import { DEFAULT_SYSTEM, useSystem } from "@/lib/system-store";

/** Tailwind's fixed type scale — there's no scale field in the store, so sizes
 *  are the framework defaults, just resolved to px for the caption. */
export const TYPE_SCALE = [
  { token: "text-xs", sizeRem: 0.75, lineHeightRem: 1 },
  { token: "text-sm", sizeRem: 0.875, lineHeightRem: 1.25 },
  { token: "text-base", sizeRem: 1, lineHeightRem: 1.5 },
  { token: "text-lg", sizeRem: 1.125, lineHeightRem: 1.75 },
  { token: "text-xl", sizeRem: 1.25, lineHeightRem: 1.75 },
  { token: "text-2xl", sizeRem: 1.5, lineHeightRem: 2 },
  { token: "text-3xl", sizeRem: 1.875, lineHeightRem: 2.25 },
  { token: "text-4xl", sizeRem: 2.25, lineHeightRem: 2.5 },
  { token: "text-5xl", sizeRem: 3, lineHeightRem: 3 },
] as const;

/** Letter-spacing steps derive from the one tracking value as offsets, the same
 *  mechanism the reference app uses to derive the radius scale from --radius. */
export const TRACKING_STEPS = [
  { token: "--tracking-tighter", offset: -0.05 },
  { token: "--tracking-tight", offset: -0.025 },
  { token: "--tracking-normal", offset: 0 },
  { token: "--tracking-wide", offset: 0.025 },
  { token: "--tracking-wider", offset: 0.05 },
  { token: "--tracking-widest", offset: 0.1 },
] as const;

export const pxFromRem = (rem: number) => Math.round(rem * 16);

/** The reference's named line heights. */
const LEADINGS = [
  { label: "Stacked", value: 1.1 },
  { label: "Balanced", value: 1.4 },
  { label: "Relaxed", value: 1.75 },
] as const;

export function TypographyPanel() {
  const { system, update } = useSystem();
  const [more, setMore] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  const changed =
    system.fontWeight !== DEFAULT_SYSTEM.fontWeight ||
    system.lineHeight !== DEFAULT_SYSTEM.lineHeight ||
    system.tracking !== DEFAULT_SYSTEM.tracking;

  return (
    <>
      <div className="px-[var(--app-section-pad-x)] pt-[var(--app-section-pad-y)]">
        <h2 className="font-[var(--app-weight-strong)] text-app-fg">Typography</h2>
      </div>

      <PanelSection title="Font family">
        <PanelRow label="Body font">
          <FontSelect
            label="Body font"
            value={system.bodyFont}
            onChange={(slug) => update({ bodyFont: slug })}
          />
        </PanelRow>
        <PanelRow label="Heading font">
          <FontSelect
            label="Heading font"
            value={system.headingFont}
            onChange={(slug) => update({ headingFont: slug })}
          />
        </PanelRow>
        <PanelRow label="Mono font">
          <FontSelect
            label="Mono font"
            value={system.monoFont}
            onChange={(slug) => update({ monoFont: slug })}
          />
        </PanelRow>
        <p className="text-app-fg-subtle">Popular on Google Fonts.</p>
        {!isInstalled(system.bodyFont) && (
          <p className="text-app-fg-subtle">Missing font file</p>
        )}
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => update({ headingFont: system.bodyFont })}
            className="h-7 flex-1 rounded-[var(--app-radius-md)] bg-app-surface-sunken text-app-fg hover:bg-app-surface-hover"
          >
            Same as body
          </button>
          <button
            type="button"
            onClick={() => update({ bodyFont: DEFAULT_SYSTEM.bodyFont })}
            className="h-7 flex-1 rounded-[var(--app-radius-md)] bg-app-surface-sunken text-app-fg hover:bg-app-surface-hover"
          >
            Sans font family
          </button>
        </div>
      </PanelSection>

      <PanelSection title="Fine tune">
        <ResettableRow
          label="Font weight"
          reset="Reset to default"
          onReset={() => {
            setProblem(null);
            update({ fontWeight: DEFAULT_SYSTEM.fontWeight });
          }}
        >
          <TokenField
            ariaLabel="Font weight"
            value={system.fontWeight}
            onCommit={(next) => {
              const parsed = Number.parseFloat(next);
              if (!Number.isInteger(parsed) || parsed < 1 || parsed > 1000) {
                setProblem("A weight must be a whole number from 1 to 1000.");
                return;
              }
              setProblem(null);
              update({ fontWeight: parsed });
            }}
          />
        </ResettableRow>
        <ResettableRow
          label="Letter spacing"
          reset="Reset to default"
          onReset={() => {
            setProblem(null);
            update({ tracking: DEFAULT_SYSTEM.tracking });
          }}
        >
          <TokenField
            ariaLabel="Letter spacing"
            value={system.tracking}
            unit="em"
            onCommit={(next) => {
              if (!next.trim()) {
                setProblem("Letter spacing cannot be empty.");
                return;
              }
              const parsed = Number.parseFloat(next);
              if (!Number.isFinite(parsed)) {
                setProblem("Letter spacing cannot be empty.");
                return;
              }
              setProblem(null);
              update({ tracking: parsed });
            }}
          />
        </ResettableRow>
        <p className="font-app-mono text-app-fg-subtle">Exported as --tracking-normal</p>
        {problem && <p className="text-app-danger-text">{problem}</p>}

        <button
          type="button"
          aria-expanded={more}
          onClick={() => setMore((previous) => !previous)}
          className="text-left text-app-fg-subtle hover:text-app-fg"
        >
          {more
            ? "Close type options"
            : changed
              ? "More type options, some values changed"
              : "More type options"}
        </button>
      </PanelSection>

      {more && (
        <PanelSection title="Type options">
          <ResettableRow
            label="Line height"
            reset="Reset size to the style default"
            onReset={() => {
              setProblem(null);
              update({ lineHeight: DEFAULT_SYSTEM.lineHeight });
            }}
          >
            <TokenField
              ariaLabel="Line height"
              value={system.lineHeight}
              onCommit={(next) => {
                const parsed = Number.parseFloat(next);
                if (!Number.isFinite(parsed) || parsed < 0.5 || parsed > 4) {
                  setProblem("Line height out of bounds.");
                  return;
                }
                setProblem(null);
                update({ lineHeight: parsed });
              }}
            />
          </ResettableRow>
          <div role="radiogroup" aria-label="Line height preset" className="flex gap-1">
            {LEADINGS.map((leading) => (
              <button
                key={leading.label}
                type="button"
                role="radio"
                aria-checked={system.lineHeight === leading.value}
                onClick={() => update({ lineHeight: leading.value })}
                className={`h-7 flex-1 rounded-[var(--app-radius-md)] ${
                  system.lineHeight === leading.value
                    ? "bg-app-surface-active font-[var(--app-weight-strong)] text-app-fg-selected"
                    : "bg-app-surface-sunken text-app-fg-muted hover:bg-app-surface-hover"
                }`}
              >
                {leading.label}
              </button>
            ))}
          </div>
          <p className="text-app-fg-subtle">Set a size, a line height or both.</p>
          <PanelRow label="Bigger text">
            <button
              type="button"
              onClick={() => update({ lineHeight: Math.min(system.lineHeight + 0.1, 4) })}
              className="h-7 rounded-[var(--app-radius-md)] bg-app-surface-sunken px-2 text-app-fg hover:bg-app-surface-hover"
            >
              Tailwind&apos;s size again
            </button>
          </PanelRow>
          <PanelRow label="Strong label">
            <span className="font-[var(--app-weight-strong)] text-app-fg">The quick brown fox</span>
          </PanelRow>
          <PanelRow label="Muted label">
            <span className="text-app-fg-muted">The quick brown fox</span>
          </PanelRow>
          <PanelRow label="Subtle text">
            <span className="text-app-fg-subtle">The quick brown fox</span>
          </PanelRow>
        </PanelSection>
      )}

      <CollapsibleSection title="Letter spacing steps">
        <p className="text-app-fg-subtle">Tracking step cannot be empty.</p>
        {TRACKING_STEPS.map(({ token, offset }) => (
          <PanelRow key={token} label={<span className="font-app-mono">{token}</span>}>
            <TokenField
              ariaLabel={token}
              readOnly
              value={+(system.tracking + offset).toFixed(4)}
              unit="em"
            />
          </PanelRow>
        ))}
      </CollapsibleSection>

      <CollapsibleSection title="Tailwind steps">
        {TYPE_SCALE.map(({ token, sizeRem, lineHeightRem }) => (
          <PanelRow key={token} label={<span className="font-app-mono">{token}</span>}>
            <TokenField
              ariaLabel={token}
              readOnly
              value={`${pxFromRem(sizeRem)}/${pxFromRem(lineHeightRem)}`}
              unit="px"
            />
          </PanelRow>
        ))}
      </CollapsibleSection>
    </>
  );
}

/** Every family the reference offers; the ones this clone does not load are inert. */
function FontSelect({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (slug: string) => void;
}) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="h-7 w-[140px] rounded-[var(--app-radius-md)] bg-app-surface-sunken px-1.5 text-app-fg outline-none"
    >
      {FONTS.map((font) => (
        <option key={font.slug} value={font.slug}>
          {font.family}
          {isInstalled(font.slug) ? "" : " (not loaded)"}
        </option>
      ))}
    </select>
  );
}
