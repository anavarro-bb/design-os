"use client";

import { PanelRow, PanelSection, ResettableRow, TokenField } from "./primitives";
import { ICON_SETS, INSTALLED_ICON_SETS } from "@/lib/icon-sets-manifest";
import { DEFAULT_SYSTEM, useSystem } from "@/lib/system-store";

const PHOSPHOR_WEIGHTS = ["thin", "light", "regular", "bold", "fill", "duotone"] as const;

export function IconsPanel() {
  const { system, update } = useSystem();

  const number = (next: string, apply: (value: number) => void, min = 0, max = Infinity) => {
    const parsed = Number.parseFloat(next);
    if (Number.isFinite(parsed) && parsed >= min && parsed <= max) apply(parsed);
  };

  return (
    <>
      <div className="px-[var(--app-section-pad-x)] pt-[var(--app-section-pad-y)]">
        <h2 className="font-[var(--app-weight-strong)] text-app-fg">Icons</h2>
      </div>

      <PanelSection title="Set">
        <div role="radiogroup" aria-label="Icon set" className="flex flex-wrap gap-1">
          {ICON_SETS.map((set) => {
            const active = system.icons === set;
            const installed = (INSTALLED_ICON_SETS as readonly string[]).includes(set);
            return (
              <button
                key={set}
                type="button"
                role="radio"
                aria-checked={active}
                disabled={!installed}
                title={installed ? undefined : "Not installed in this system."}
                onClick={() => update({ icons: set })}
                className={`h-7 flex-1 rounded-[var(--app-radius-md)] disabled:opacity-40 ${
                  active
                    ? "bg-app-surface-active font-[var(--app-weight-strong)] text-app-fg-selected"
                    : "bg-app-surface-sunken text-app-fg-muted hover:bg-app-surface-hover"
                }`}
              >
                {set}
              </button>
            );
          })}
        </div>
        <p className="text-app-fg-subtle">Add your own SVG icons with Pro.</p>
        <p className="text-app-fg-subtle">
          The system has no custom icons; add the icon in the same call.
        </p>
      </PanelSection>

      <PanelSection title="Fine tune">
        <ResettableRow
          label="Icon size"
          reset="Reset icon size to the style default"
          onReset={() => update({ iconSize: DEFAULT_SYSTEM.iconSize })}
        >
          <TokenField
            ariaLabel="Icon size"
            unit="px"
            value={system.iconSize}
            onCommit={(next) => number(next, (iconSize) => update({ iconSize }), 8, 96)}
          />
        </ResettableRow>
        <ResettableRow
          label="Icon stroke width"
          reset="Reset Stroke to the system default"
          onReset={() => update({ iconStroke: DEFAULT_SYSTEM.iconStroke })}
        >
          <TokenField
            ariaLabel="Icon stroke width"
            value={system.iconStroke}
            onCommit={(next) => number(next, (iconStroke) => update({ iconStroke }), 0.25, 4)}
          />
        </ResettableRow>
        <ResettableRow
          label="Icon color"
          reset="Reset icon color to the style default"
          onReset={() => update({ iconColor: DEFAULT_SYSTEM.iconColor })}
        >
          <TokenField
            ariaLabel="Icon color"
            value={system.iconColor}
            onCommit={(next) => update({ iconColor: next.trim() || DEFAULT_SYSTEM.iconColor })}
          />
        </ResettableRow>
        <ResettableRow
          label="Icon opacity"
          reset="Reset icon opacity to the style default"
          onReset={() => update({ iconOpacity: DEFAULT_SYSTEM.iconOpacity })}
        >
          <TokenField
            ariaLabel="Icon opacity"
            value={system.iconOpacity}
            onCommit={(next) => number(next, (iconOpacity) => update({ iconOpacity }), 0, 1)}
          />
        </ResettableRow>
      </PanelSection>

      <PanelSection title="Phosphor">
        <PanelRow label="Phosphor icon weight">
          <select
            aria-label="Phosphor icon weight"
            value={system.phosphorWeight}
            onChange={(event) => update({ phosphorWeight: event.target.value })}
            className="h-7 rounded-[var(--app-radius-md)] bg-app-surface-sunken px-1.5 text-app-fg outline-none"
          >
            {PHOSPHOR_WEIGHTS.map((weight) => (
              <option key={weight} value={weight}>
                {weight}
              </option>
            ))}
          </select>
        </PanelRow>
        <p className="text-app-fg-subtle">
          Phosphor&apos;s weight is set for the whole system on the Icons page.
        </p>
      </PanelSection>
    </>
  );
}
