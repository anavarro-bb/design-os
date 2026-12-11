"use client";

import { useState } from "react";
import { CollapsibleSection, PanelRow, PanelSection, TokenField } from "./primitives";
import { CONTROL_STEPS, useSystem } from "@/lib/system-store";

export function ControlsPanel() {
  const { system, update } = useSystem();
  const [ring, setRing] = useState({ width: 3, offset: 2, strength: 50 });
  const [problem, setProblem] = useState<string | null>(null);

  return (
    <>
      <div className="px-[var(--app-section-pad-x)] pt-[var(--app-section-pad-y)]">
        <h2 className="font-[var(--app-weight-strong)] text-app-fg">Controls</h2>
      </div>

      <PanelSection title="Fine tune">
        <PanelRow label="Height">
          <TokenField
            ariaLabel="Control height"
            value={system.controlHeight}
            unit="rem"
            onCommit={(next) => {
              const parsed = Number.parseFloat(next);
              if (Number.isFinite(parsed) && parsed > 0) update({ controlHeight: parsed });
            }}
          />
        </PanelRow>
        <p className="font-app-mono text-app-fg-subtle">Control value · click to detach</p>
      </PanelSection>

      <PanelSection title="Focus ring">
        <PanelRow label="Ring width">
          <TokenField
            ariaLabel="Ring width"
            unit="px"
            value={ring.width}
            onCommit={(next) => {
              const parsed = Number.parseFloat(next);
              if (!Number.isFinite(parsed)) {
                setProblem("Set at least one of shape, width, offset or strength.");
                return;
              }
              setProblem(null);
              setRing({ ...ring, width: parsed });
            }}
          />
        </PanelRow>
        <PanelRow label="Ring offset width">
          <TokenField
            ariaLabel="Ring offset width"
            unit="px"
            value={ring.offset}
            onCommit={(next) => {
              const parsed = Number.parseFloat(next);
              if (!Number.isFinite(parsed)) {
                setProblem("Set at least one of shape, width, offset or strength.");
                return;
              }
              setProblem(null);
              setRing({ ...ring, offset: parsed });
            }}
          />
        </PanelRow>
        <PanelRow label="Focus strength">
          <TokenField
            ariaLabel="Focus strength"
            unit="%"
            value={ring.strength}
            onCommit={(next) => {
              const parsed = Number.parseFloat(next);
              if (!Number.isInteger(parsed) || parsed < 0 || parsed > 100) {
                setProblem(
                  "Focus strength must be a whole number from 0 to 100 (percent of --ring).",
                );
                return;
              }
              setProblem(null);
              setRing({ ...ring, strength: parsed });
            }}
          />
        </PanelRow>
        <p className="text-app-fg-subtle">Field outlines and the focus ring.</p>
        {problem && <p className="text-app-danger-text">{problem}</p>}
      </PanelSection>

      <CollapsibleSection title="Derived values">
        {CONTROL_STEPS.map(({ token, factor }) => (
          <PanelRow key={token} label={<span className="font-app-mono">{token}</span>}>
            <TokenField
              ariaLabel={token}
              readOnly
              value={+(system.controlHeight * factor).toFixed(3)}
              unit="rem"
            />
          </PanelRow>
        ))}
      </CollapsibleSection>
    </>
  );
}
