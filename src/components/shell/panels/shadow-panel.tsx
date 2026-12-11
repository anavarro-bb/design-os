"use client";

import { useState } from "react";
import {
  CollapsibleSection,
  PanelRow,
  PanelSection,
  ResettableRow,
  TokenField,
} from "./primitives";
import { DEFAULT_SYSTEM, useSystem, type SystemState } from "@/lib/system-store";

/** Each step scales the one seed by a factor, exactly like the radius scale
 *  derives every step from one base value. */
export const SHADOW_STEPS = [
  { token: "shadow-2xs", factor: 0.5 },
  { token: "shadow-xs", factor: 1 },
  { token: "shadow-sm", factor: 1.5 },
  { token: "shadow-md", factor: 2.5 },
  { token: "shadow-lg", factor: 4 },
  { token: "shadow-xl", factor: 6 },
  { token: "shadow-2xl", factor: 9 },
] as const;

/** Appends the seed's opacity to its color, e.g. "oklch(0 0 0)" -> "oklch(0 0 0 / 0.1)". */
function withAlpha(color: string, opacity: number): string {
  const trimmed = color.trim();
  return trimmed.endsWith(")") ? `${trimmed.slice(0, -1)} / ${opacity})` : trimmed;
}

/** Composes the box-shadow value for one scale step from the seed. */
export function composeShadow(system: SystemState, factor = 1): string {
  const blur = +(system.shadowBlur * factor).toFixed(2);
  const spread = +(system.shadowSpread * factor).toFixed(2);
  const offsetY = +(system.shadowOffsetY * factor).toFixed(2);
  return `${system.shadowOffsetX}px ${offsetY}px ${blur}px ${spread}px ${withAlpha(system.shadowColor, system.shadowOpacity)}`;
}

export function ShadowPanel() {
  const { system, update } = useSystem();
  const [editing, setEditing] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  const number = (next: string, apply: (value: number) => void, min = -Infinity, max = Infinity) => {
    const parsed = Number.parseFloat(next);
    if (Number.isFinite(parsed) && parsed >= min && parsed <= max) apply(parsed);
  };

  return (
    <>
      <div className="px-[var(--app-section-pad-x)] pt-[var(--app-section-pad-y)]">
        <h2 className="font-[var(--app-weight-strong)] text-app-fg">Shadow</h2>
      </div>

      <PanelSection title="Shadow">
        <PanelRow label="Custom shadow">
          <TokenField ariaLabel="Custom shadow" readOnly value={composeShadow(system)} />
        </PanelRow>
        {problem && <p className="text-app-danger-text">{problem}</p>}
        <p className="text-app-fg-subtle">
          Set the default shadow seed first: the steps you did not send follow it.
        </p>
        <button
          type="button"
          aria-expanded={editing}
          onClick={() => setEditing((previous) => !previous)}
          className="text-left text-app-fg-subtle hover:text-app-fg"
        >
          {editing ? "Close shadow editor" : "Edit shadow parts"}
        </button>
      </PanelSection>

      {editing && (
        <PanelSection title="Fine tune">
          <ResettableRow
            label="Color"
            reset="Reset color to the style default"
            onReset={() => update({ shadowColor: DEFAULT_SYSTEM.shadowColor })}
          >
            <TokenField
              ariaLabel="Shadow color"
              value={system.shadowColor}
              onCommit={(next) => {
                const value = next.trim();
                if (!value) return;
                if (!value.startsWith("oklch(")) {
                  setProblem("Layer color must be oklch.");
                  return;
                }
                setProblem(null);
                update({ shadowColor: value });
              }}
            />
          </ResettableRow>
          <ResettableRow
            label="Opacity"
            reset="Reset opacity to the style default"
            onReset={() => update({ shadowOpacity: DEFAULT_SYSTEM.shadowOpacity })}
          >
            <TokenField
              ariaLabel="Shadow opacity"
              value={system.shadowOpacity}
              onCommit={(next) => number(next, (shadowOpacity) => update({ shadowOpacity }), 0, 1)}
            />
          </ResettableRow>
          <ResettableRow
            label="Blur"
            reset="Reset size to the style default"
            onReset={() => update({ shadowBlur: DEFAULT_SYSTEM.shadowBlur })}
          >
            <TokenField
              ariaLabel="Shadow blur"
              unit="px"
              value={system.shadowBlur}
              onCommit={(next) => {
                const parsed = Number.parseFloat(next);
                if (Number.isFinite(parsed) && parsed < 0) {
                  setProblem("Blur cannot be negative.");
                  return;
                }
                setProblem(null);
                number(next, (shadowBlur) => update({ shadowBlur }), 0);
              }}
            />
          </ResettableRow>
          <ResettableRow
            label="Spread"
            reset="Reset size to the style default"
            onReset={() => update({ shadowSpread: DEFAULT_SYSTEM.shadowSpread })}
          >
            <TokenField
              ariaLabel="Shadow spread"
              unit="px"
              value={system.shadowSpread}
              onCommit={(next) => number(next, (shadowSpread) => update({ shadowSpread }))}
            />
          </ResettableRow>
          <ResettableRow
            label="Offset X"
            reset="Reset offset to the style default"
            onReset={() => update({ shadowOffsetX: DEFAULT_SYSTEM.shadowOffsetX })}
          >
            <TokenField
              ariaLabel="Shadow offset X"
              unit="px"
              value={system.shadowOffsetX}
              onCommit={(next) => {
                if (!Number.isFinite(Number.parseFloat(next))) {
                  setProblem("Layer offsets must be numbers.");
                  return;
                }
                setProblem(null);
                number(next, (shadowOffsetX) => update({ shadowOffsetX }));
              }}
            />
          </ResettableRow>
          <ResettableRow
            label="Offset Y"
            reset="Reset offset to the style default"
            onReset={() => update({ shadowOffsetY: DEFAULT_SYSTEM.shadowOffsetY })}
          >
            <TokenField
              ariaLabel="Shadow offset Y"
              unit="px"
              value={system.shadowOffsetY}
              onCommit={(next) => {
                if (!Number.isFinite(Number.parseFloat(next))) {
                  setProblem("Layer offsets must be numbers.");
                  return;
                }
                setProblem(null);
                number(next, (shadowOffsetY) => update({ shadowOffsetY }));
              }}
            />
          </ResettableRow>
        </PanelSection>
      )}

      <CollapsibleSection title="Derived values">
        <p className="text-app-fg-subtle">A shadow step needs at least one layer.</p>
        {SHADOW_STEPS.map(({ token, factor }) => (
          <PanelRow key={token} label={<span className="font-app-mono">{token}</span>}>
            <TokenField ariaLabel={token} readOnly value={composeShadow(system, factor)} />
          </PanelRow>
        ))}
      </CollapsibleSection>
    </>
  );
}
