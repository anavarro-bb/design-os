"use client";

import { useState } from "react";
import {
  CollapsibleSection,
  PanelRow,
  PanelSection,
  ResettableRow,
  TokenField,
} from "./primitives";
import { radiusDisallowed, radiusLocked, styleEntry } from "@/lib/styles-manifest";
import { DEFAULT_SYSTEM, RADIUS_PRESETS, RADIUS_STEPS, useSystem } from "@/lib/system-store";

/** Corner swatch used by the preset row. */
function CornerSwatch({ radius }: { radius: number }) {
  return (
    <span className="flex h-6 w-10 items-end justify-end">
      <span
        className="h-4 w-7 border-t border-l border-app-fg-muted"
        style={{ borderTopLeftRadius: `${radius}rem` }}
      />
    </span>
  );
}

export function RadiusPanel() {
  const [problem, setProblem] = useState<string | null>(null);
  const { system, update } = useSystem();

  // Styles can lock the radius outright, or disallow its larger steps.
  const locked = radiusLocked(system.style);
  const disallowed = radiusDisallowed(system.style);
  const blocksLarge = disallowed.includes("large");

  return (
    <>
      <div className="px-[var(--app-section-pad-x)] pt-[var(--app-section-pad-y)]">
        <h2 className="font-[var(--app-weight-strong)] text-app-fg">Radius</h2>
      </div>

      {locked && (
        <PanelSection title="">
          <p className="text-app-fg-subtle">
            Locked by style — {styleEntry(system.style).title} fixes the radius.
          </p>
        </PanelSection>
      )}

      <PanelSection title="Presets">
        <div role="radiogroup" aria-label="Radius presets" className="flex gap-1.5">
          {RADIUS_PRESETS.map((preset) => {
            const active = Math.abs(system.radius - preset) < 0.001;
            const unavailable = locked || (blocksLarge && preset >= 1);
            return (
              <button
                key={preset}
                type="button"
                role="radio"
                aria-checked={active}
                aria-label={`Radius ${preset}rem`}
                disabled={unavailable}
                onClick={() => update({ radius: preset })}
                className={`grid h-9 flex-1 place-items-center rounded-[var(--app-radius-md)] border disabled:opacity-40 ${
                  active
                    ? "border-app-line-strong bg-app-surface"
                    : "border-transparent bg-app-surface-sunken hover:bg-app-surface-hover"
                }`}
              >
                <CornerSwatch radius={preset} />
              </button>
            );
          })}
        </div>
      </PanelSection>

      <PanelSection title="Fine tune">
        <ResettableRow
          label="Radius"
          reset="Reset radius to the style default"
          onReset={() => update({ radius: DEFAULT_SYSTEM.radius })}
        >
          <TokenField
            ariaLabel="Base radius"
            readOnly={locked}
            value={system.radius}
            unit="rem"
            onCommit={(next) => {
              if (!next.trim()) {
                setProblem("Radius step cannot be empty.");
                return;
              }
              const parsed = Number.parseFloat(next);
              if (!Number.isFinite(parsed) || parsed < 0) {
                setProblem("String expected.");
                return;
              }
              setProblem(null);
              update({ radius: parsed });
            }}
          />
        </ResettableRow>
        {problem && <p className="text-app-danger-text">{problem}</p>}
      </PanelSection>

      <CollapsibleSection title="Derived steps">
        {RADIUS_STEPS.map(({ token, factor }) => (
          <PanelRow key={token} label={<span className="font-app-mono">{token}</span>}>
            <TokenField
              ariaLabel={token}
              readOnly
              value={+(system.radius * factor).toFixed(3)}
              unit="rem"
            />
          </PanelRow>
        ))}
      </CollapsibleSection>
    </>
  );
}
