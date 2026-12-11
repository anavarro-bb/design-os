"use client";

import { IconChevronDown, IconChevronRight, IconInfoCircle, IconRotate } from "@tabler/icons-react";
import { useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { useRadioNav } from "@/lib/radio-nav";

/** `action`, when given, sits beside the title — e.g. the reference's small
 *  info icon at the right of a section heading. */
export function PanelSection({
  title,
  hint,
  action,
  children,
}: {
  title: string;
  /** Read on hover of the title, like CollapsibleSection's. */
  hint?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="border-b border-app-line-subtle px-[var(--app-section-pad-x)] py-[var(--app-section-pad-y)] last:border-b-0">
      {title && (
        <div className="mb-2 flex items-center justify-between gap-2">
          <h3 className="font-[var(--app-weight-strong)] text-app-fg" title={hint}>
            {title}
          </h3>
          {action}
        </div>
      )}
      <div className="grid gap-[var(--app-row-gap)]">{children}</div>
    </section>
  );
}

/** `hint`, when given, is the section's explanation, read on hover of the
 *  title instead of being printed on the panel — "Hover the section title
 *  to read this. Nothing explanatory is drawn on the panel itself." */
export function CollapsibleSection({
  title,
  hint,
  children,
  defaultOpen = true,
}: {
  title: string;
  hint?: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className="border-b border-app-line-subtle px-[var(--app-section-pad-x)] py-[var(--app-section-pad-y)] last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        title={hint}
        className="mb-2 flex w-full items-center justify-between font-[var(--app-weight-strong)] text-app-fg"
      >
        {title}
        {open ? <IconChevronDown size={14} stroke={2} /> : <IconChevronRight size={14} stroke={2} />}
      </button>
      {open && <div className="grid gap-[var(--app-row-gap)]">{children}</div>}
    </section>
  );
}

/** Like CollapsibleSection, but with a small action (e.g. a "+" button) beside
 *  the chevron instead of inside the toggle — the reference's "Custom" section. */
export function CollapsibleSectionWithAction({
  title,
  hint,
  action,
  children,
  defaultOpen = true,
}: {
  title: string;
  hint?: string;
  action: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className="border-b border-app-line-subtle px-[var(--app-section-pad-x)] py-[var(--app-section-pad-y)] last:border-b-0">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="truncate font-[var(--app-weight-strong)] text-app-fg" title={hint}>
          {title}
        </span>
        <div className="flex items-center gap-1">
          {action}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? `Collapse ${title}` : `Expand ${title}`}
            className="grid size-5 shrink-0 place-items-center text-app-fg-subtle hover:text-app-fg"
          >
            {open ? <IconChevronDown size={14} stroke={2} /> : <IconChevronRight size={14} stroke={2} />}
          </button>
        </div>
      </div>
      {open && <div className="grid gap-[var(--app-row-gap)]">{children}</div>}
    </section>
  );
}

export function PanelRow({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    // The label keeps a floor of its own so a wide control cannot squeeze it
    // out, and the control column shrinks instead.
    <div className="grid h-7 grid-cols-[minmax(0,auto)_minmax(4.5rem,1fr)] items-center gap-2">
      <span className="truncate text-app-fg-muted">{label}</span>
      <div className="flex min-w-0 items-center justify-end gap-1 text-app-fg">{children}</div>
    </div>
  );
}

/** The units the inspector's scale fields cycle through, in the reference's
 *  own order: its unit button reads "Unit: TW. Switch to PX", then
 *  "Unit: PX. Switch to REM", then back to TW. */
export type Unit = "TW" | "PX" | "REM";

const NEXT_UNIT: Partial<Record<string, Unit>> = { TW: "PX", PX: "REM", REM: "TW" };

/** "Unit: TW. Switch to PX", the way the reference names its unit button. A
 *  unit outside the cycle is a static suffix and never gets a button. */
const unitLabel = (unit: string) =>
  NEXT_UNIT[unit] ? `Unit: ${unit}. Switch to ${NEXT_UNIT[unit]}` : `Unit: ${unit}`;

/** Numeric token field with a unit suffix, matching the inspector's fields.
 *  An unset value shows as a muted dash, as the reference's compact fields do. */
export function TokenField({
  value,
  unit,
  onCommit,
  onUnitClick,
  icon,
  readOnly,
  compact,
  truncate,
  ariaLabel,
}: {
  value: string | number;
  unit?: string;
  onCommit?: (next: string) => void;
  /** The unit becomes a button, e.g. to swap a token step for a raw pixel value. */
  onUnitClick?: () => void;
  /** A leading glyph inside the field, e.g. the gap or padding-axis icon. */
  icon?: ReactNode;
  readOnly?: boolean;
  /** Narrower max width, for fields that share a row (e.g. W next to H). */
  compact?: boolean;
  /** Ellipsize the value instead of letting it scroll, e.g. a long oklch(...) string. */
  truncate?: boolean;
  ariaLabel: string;
}) {
  return (
    <div
      className={`flex h-7 w-full min-w-0 items-center gap-0.5 overflow-hidden rounded-[var(--app-radius-md)] bg-app-surface-sunken pr-1 pl-1 ${
        compact ? "min-w-0 flex-1" : "max-w-[140px]"
      }`}
    >
      {icon && (
        <span className="min-w-0 truncate text-app-ui-sm text-app-fg-subtle">{icon}</span>
      )}
      <input
        aria-label={ariaLabel}
        defaultValue={String(value)}
        key={String(value)}
        placeholder="—"
        readOnly={readOnly}
        onBlur={(e) => onCommit?.(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") (e.target as HTMLInputElement).blur();
        }}
        // A compact field may shrink to nothing so two fit a row; a full-width
        // one keeps enough room to show its value next to a long label.
        className={`w-0 flex-1 bg-transparent px-0.5 text-app-fg outline-none placeholder:text-app-fg-subtle read-only:text-app-fg-muted ${
          compact ? "min-w-[1.5rem]" : "min-w-[2.25rem]"
        } ${
          truncate ? "truncate" : ""
        }`}
      />
      {unit &&
        (onUnitClick ? (
          <button
            type="button"
            aria-label={unitLabel(unit)}
            title={unitLabel(unit)}
            onClick={onUnitClick}
            className="shrink-0 text-app-ui-sm text-app-fg-subtle hover:text-app-fg"
          >
            {unit}
          </button>
        ) : (
          <span className="shrink-0 text-app-ui-sm text-app-fg-subtle">{unit}</span>
        ))}
    </div>
  );
}

/** A dense two-column row: a small label, a control on the right. The reference's
 *  compact inspector rows use this shape for every field in a component page. */
export function CompactRow({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    // The label keeps its own column so it reads in full ("Max size", "Text
    // color"); the controls share what is left and compress instead.
    <div className="grid h-7 grid-cols-[minmax(0,3.125rem)_minmax(4.5rem,1fr)] items-center gap-1">
      <span className="truncate text-app-fg-muted">{label}</span>
      <div className="flex min-w-0 items-center justify-end gap-0.5">{children}</div>
    </div>
  );
}

/** A single small icon button, for the per-row and per-section glyphs the
 *  compact inspector uses instead of text links (lock, expand, reset, more). */
export function IconButton({
  label,
  active,
  onClick,
  children,
  ...rest
}: {
  label: string;
  active?: boolean;
  onClick?: () => void;
  children: ReactNode;
  // A caller inside a radiogroup passes that group's roles and keys through
  // (see useRadioNav). Without the rest spread they were silently dropped: a
  // JSX spread is not excess-property-checked, so it compiled and did nothing.
} & Omit<ComponentPropsWithoutRef<"button">, "aria-label" | "title" | "className" | "children">) {
  return (
    <button
      type="button"
      aria-label={label}
      // Pressed and checked are different things: as a radio it is the group
      // that reports the selection, and aria-pressed would contradict it.
      aria-pressed={rest.role === "radio" ? undefined : active}
      title={label}
      onClick={onClick}
      className={`grid size-6 shrink-0 place-items-center rounded-[var(--app-radius-sm)] ${
        active
          ? "bg-app-surface-active text-app-fg-selected"
          : "text-app-fg-subtle hover:bg-app-surface-hover hover:text-app-fg"
      }`}
      {...rest}
    >
      {children}
    </button>
  );
}

/** Two independent controls side by side, each with its own tiny label above
 *  it — the reference's shape for e.g. "Font family" next to "Weight". */
export function PairedRow({
  left,
  right,
}: {
  left: { label: string; control: ReactNode };
  right: { label: string; control: ReactNode };
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {[left, right].map((side) => (
        <div key={side.label} className="grid gap-1">
          <span className="truncate text-app-fg-subtle">{side.label}</span>
          {side.control}
        </div>
      ))}
    </div>
  );
}

/** A row of small icon buttons, single-select, e.g. Distribution or Text align. */
export function IconSegmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { value: T; label: string; icon: ReactNode }[];
  value: T | "";
  onChange: (next: T) => void;
}) {
  const optionProps = useRadioNav(
    options.map((option) => option.value),
    value,
    onChange,
  );
  return (
    <div role="radiogroup" aria-label={label} className="flex items-center gap-0.5">
      {options.map((option, index) => (
        <IconButton
          key={option.value}
          label={option.label}
          active={value === option.value}
          {...optionProps(index)}
        >
          {option.icon}
        </IconButton>
      ))}
    </div>
  );
}

/** A section's explanation behind its info icon. The icon used to be an
 *  IconButton carrying the text as its tooltip and nothing else, so clicking
 *  it did nothing, Enter on it did nothing, and on a touch screen the text was
 *  unreachable — the explanation was there but only a mouse could read it.
 *  Hovering still shows the tooltip; a click now opens the same text. */
export function InfoHint({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative flex">
      <IconButton
        label={text}
        active={open}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <IconInfoCircle size={14} stroke={1.75} />
      </IconButton>
      {open && (
        <span
          role="note"
          className="absolute top-7 right-0 z-10 w-56 rounded-[var(--app-radius-md)] border border-app-line bg-app-surface p-2 text-app-fg-muted shadow-app-overlay"
        >
          {text}
        </span>
      )}
    </span>
  );
}

/** The reference pairs each editable value with a reset to its style default. */
export function ResetButton({ label, onReset }: { label: string; onReset: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onReset}
      className="grid size-3 shrink-0 place-items-center rounded-[var(--app-radius-sm)] text-app-fg-subtle hover:bg-app-surface-hover hover:text-app-fg"
    >
      <IconRotate size={12} stroke={1.75} />
    </button>
  );
}

/** A value and its reset, as every fine-tune row in the reference reads. */
export function ResettableRow({
  label,
  reset,
  onReset,
  children,
}: {
  label: ReactNode;
  reset: string;
  onReset: () => void;
  children: ReactNode;
}) {
  return (
    <PanelRow label={label}>
      <div className="flex items-center gap-1">
        {children}
        <ResetButton label={reset} onReset={onReset} />
      </div>
    </PanelRow>
  );
}
