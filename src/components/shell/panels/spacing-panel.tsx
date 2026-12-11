"use client";

import { useState } from "react";
import { CollapsibleSection, PanelRow, PanelSection, TokenField } from "./primitives";
import { useSystem } from "@/lib/system-store";

/** Steps the base spacing value multiplies, matching the Spacing page's scale. */
const SPACING_STEPS = [0.5, 1, 1.5, 2, 3, 4, 6, 8, 12, 16] as const;

export function SpacingPanel() {
  const { system, update } = useSystem();
  const [problem, setProblem] = useState<string | null>(null);

  return (
    <>
      <div className="px-[var(--app-section-pad-x)] pt-[var(--app-section-pad-y)]">
        <h2 className="font-[var(--app-weight-strong)] text-app-fg">Spacing</h2>
      </div>

      <PanelSection title="Fine tune">
        <PanelRow label="Space around">
          <TokenField
            ariaLabel="Base spacing"
            value={system.spacing}
            unit="rem"
            onCommit={(next) => {
              if (!next.trim()) {
                setProblem("Spacing cannot be empty.");
                return;
              }
              const parsed = Number.parseFloat(next);
              if (!Number.isFinite(parsed) || parsed < 0) {
                setProblem("String expected.");
                return;
              }
              setProblem(null);
              update({ spacing: parsed });
            }}
          />
        </PanelRow>
        {problem && <p className="text-app-danger-text">{problem}</p>}
      </PanelSection>

      <CollapsibleSection title="Derived values">
        {SPACING_STEPS.map((step) => (
          <PanelRow key={step} label={<span className="font-app-mono">{`space-${step}`}</span>}>
            <TokenField
              ariaLabel={`space-${step}`}
              readOnly
              value={+(system.spacing * step).toFixed(3)}
              unit="rem"
            />
          </PanelRow>
        ))}
      </CollapsibleSection>
    </>
  );
}
