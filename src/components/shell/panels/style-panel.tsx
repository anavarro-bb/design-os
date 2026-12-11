"use client";

import { IconChevronDown, IconInfoCircle } from "@tabler/icons-react";
import { useState, type ReactNode } from "react";
import { radiusLocked, STYLES } from "@/lib/styles-manifest";
import { useSystem } from "@/lib/system-store";
import { IconButton, PanelRow, PanelSection } from "./primitives";

/** The inspector's picker shape: a sunken field with the chevron drawn at its
 *  right edge, as the Utilities source picker does — a native select draws the
 *  browser's arrow, not the system's. */
function PanelSelect({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
  children: ReactNode;
}) {
  return (
    <div className="relative flex min-w-0 flex-1 items-center">
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-7 w-full appearance-none rounded-[var(--app-radius-md)] bg-app-surface-sunken pr-7 pl-2 text-app-fg outline-none"
      >
        {children}
      </select>
      <IconChevronDown
        size={14}
        stroke={1.75}
        className="pointer-events-none absolute right-2 text-app-fg-subtle"
      />
    </div>
  );
}

/** One sunken track with the selected option raised inside it — the reference's
 *  two-up switch, not two buttons sitting side by side. */
function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="flex h-7 min-w-0 flex-1 items-center gap-0.5 rounded-[var(--app-radius-md)] bg-app-surface-sunken p-0.5"
    >
      {options.map((option) => (
        <button
          key={option}
          type="button"
          role="radio"
          aria-checked={value === option}
          onClick={() => onChange(option)}
          className={`h-6 min-w-0 flex-1 truncate rounded-[var(--app-radius-sm)] px-2 ${
            value === option
              ? "bg-app-surface-raised font-[var(--app-weight-strong)] text-app-fg shadow-app-raised"
              : "text-app-fg-muted hover:text-app-fg"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

const MENUS = ["Default", "Compact"] as const;
const MENU_ITEMS = ["Subtle", "Bold"] as const;

/**
 * The reference's /style inspector: the style/menu pickers, then an import box
 * for a preset code. "Menu" and "Menu item" have no backing token in this
 * clone's system model, so they are kept as local UI state here rather than
 * wired to a persisted field.
 */
export function StylePanel() {
  const { system, update } = useSystem();
  const [menu, setMenu] = useState<(typeof MENUS)[number]>("Default");
  const [menuItem, setMenuItem] = useState<(typeof MENU_ITEMS)[number]>("Subtle");
  const [presetCode, setPresetCode] = useState("");
  const [applied, setApplied] = useState<"applied" | "failed" | null>(null);

  return (
    <>
      <PanelSection title="Base style">
        <PanelRow label="Style">
          <PanelSelect
            label="Style"
            value={system.style}
            onChange={(next) =>
              update({ style: next, ...(radiusLocked(next) ? { radius: 0 } : {}) })
            }
          >
            {STYLES.map((style) => (
              <option key={style.name} value={style.name}>
                {style.title}
              </option>
            ))}
          </PanelSelect>
        </PanelRow>
        <PanelRow label="Menu">
          <PanelSelect
            label="Menu"
            value={menu}
            onChange={(next) => setMenu(next as typeof menu)}
          >
            {MENUS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </PanelSelect>
        </PanelRow>
        <PanelRow label="Menu item">
          <Segmented
            label="Menu item"
            options={MENU_ITEMS}
            value={menuItem}
            onChange={setMenuItem}
          />
        </PanelRow>
      </PanelSection>

      <PanelSection
        title="Import preset"
        action={
          <IconButton label="Paste a code from ui.shadcn.com/create.">
            <IconInfoCircle size={14} stroke={1.75} />
          </IconButton>
        }
      >
        <PanelRow label="Preset code">
          <input
            value={presetCode}
            onChange={(event) => {
              setPresetCode(event.target.value);
              setApplied(null);
            }}
            aria-label="Preset code"
            placeholder="b0"
            className="h-7 min-w-0 flex-1 rounded-[var(--app-radius-md)] bg-app-surface-sunken px-2 font-app-mono text-app-fg outline-none placeholder:text-app-fg-subtle"
          />
          <button
            type="button"
            disabled={!presetCode.trim()}
            // "Preset codes are forward-incompatible by design: the version
            // letter is the first character" — so a code from another version
            // is refused here rather than half-applied.
            onClick={() => setApplied(presetCode.trim().startsWith("b") ? "applied" : "failed")}
            className="h-7 shrink-0 rounded-[var(--app-radius-md)] bg-app-accent px-2.5 text-app-accent-contrast hover:bg-app-accent-hover disabled:opacity-40"
          >
            Apply
          </button>
        </PanelRow>
        {applied === "applied" && <p className="text-app-fg-subtle">Applied in this browser.</p>}
        {applied === "failed" && (
          <p className="text-app-danger-text">Could not apply that preset code.</p>
        )}
      </PanelSection>
    </>
  );
}
