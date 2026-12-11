"use client";

import { useDemoProps, type PropSpec } from "@/lib/demo-props";
import { CollapsibleSection, PanelRow, ResetButton } from "./primitives";

function Switch({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`h-5 w-9 rounded-[var(--app-radius-full)] p-0.5 transition-colors ${
        checked ? "bg-app-accent" : "bg-app-switch-track-off"
      }`}
    >
      <span
        className={`block size-4 rounded-full bg-app-surface transition-transform ${
          checked ? "translate-x-4" : ""
        }`}
      />
    </button>
  );
}

/** The demo's props, as the reference documents them on a component page. */
export function PropsPanel({ slug }: { slug: string }) {
  const { specs, valueOf, set, reset, edited } = useDemoProps(slug);
  if (specs.length === 0) return null;

  const control = (spec: PropSpec) => {
    if (spec.kind === "switch")
      return (
        <Switch
          label={spec.label}
          checked={Boolean(valueOf(spec))}
          onChange={(next) => set(spec.name, next)}
        />
      );
    return (
      <select
        aria-label={spec.label}
        value={String(valueOf(spec))}
        onChange={(event) => set(spec.name, event.target.value)}
        className="h-7 w-[140px] rounded-[var(--app-radius-md)] bg-app-surface-sunken px-1.5 text-app-fg outline-none"
      >
        {spec.options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    );
  };

  return (
    <CollapsibleSection title="Type options" defaultOpen={false}>
      <p className="text-app-fg-subtle">Every control, off the happy path</p>
      {specs.map((spec) => (
        <div key={spec.name} className="grid gap-[var(--app-row-gap)]">
          <PanelRow label={spec.label}>{control(spec)}</PanelRow>
          <p className="text-app-fg-subtle">{spec.detail}</p>
          <p className="text-app-fg-subtle">{spec.scope}</p>
        </div>
      ))}
      <PanelRow label="Changed props">
        <div className="flex items-center gap-1">
          <span>{edited}</span>
          <ResetButton label="Give at least one prop to set or reset." onReset={reset} />
        </div>
      </PanelRow>
      {edited > 0 && <p className="text-app-fg-subtle">More type options, some values changed</p>}
    </CollapsibleSection>
  );
}
