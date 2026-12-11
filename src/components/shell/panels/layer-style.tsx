"use client";

import {
  IconAlignCenter,
  IconAlignJustified,
  IconAlignLeft,
  IconAlignRight,
  IconArrowAutofitWidth,
  IconArrowDown,
  IconArrowRight,
  IconArrowsLeftRight,
  IconArrowsUpDown,
  IconBoxModel,
  IconLayoutDistributeHorizontal,
  IconLock,
  IconLockOpen,
} from "@tabler/icons-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  colourOf,
  colourPattern,
  exactPattern,
  prefixPattern,
  prefixed,
  replace,
  valueOf,
  valueOfExcept,
} from "@/lib/class-axes";
import { useLayerSelection } from "@/lib/layer-selection";
import { previewDocument } from "@/lib/preview-frame";
import {
  CollapsibleSection,
  CompactRow,
  IconButton,
  IconSegmented,
  PairedRow,
  PanelRow,
  PanelSection,
  ResetButton,
  ResettableRow,
  TokenField, type Unit } from "./primitives";

/** One control over the selected layer's classes. The reference's own lint rule
 *  is "Styles go in classes, not in a style attribute", so every axis here
 *  writes Tailwind classes rather than inline styles. */
type Exclusive = {
  kind: "exclusive";
  label: string;
  note?: string;
  /** Shown instead of note when the layer is a grid. */
  gridNote?: string;
  reset: string;
  options: { label: string; value: string }[];
};

type Scale = {
  kind: "scale";
  label: string;
  note?: string;
  reset: string;
  prefix: string;
  unit?: string;
  /** Classes that share the prefix but belong to another axis, e.g. border-dashed. */
  keep?: string[];
  /** Reads and writes the colour of a prefix whose numbers another axis owns. */
  colour?: boolean;
  /** A leading glyph inside the field, e.g. a gap or padding-axis icon. */
  icon?: ReactNode;
  /** Shows the step/pixel unit chip and lets it toggle between the two. */
  tw?: boolean;
};

type Sides = {
  kind: "sides";
  label: string;
  note: string;
  reset: string;
  /** The one-value class, the two axis classes, then the four sides. */
  all: string;
  axes: [string, string];
  sides: [string, string, string, string];
  sideLabels: [string, string, string, string];
  apart: string;
  together: string;
  disagree: string;
};

type Axis = Exclusive | Scale | Sides;

const SPACE: Sides = {
  kind: "sides",
  label: "Padding",
  note: "Writes p-*, px-* and py-*, or a side's own.",
  reset: "Reset size to the style default",
  all: "p",
  axes: ["px", "py"],
  sides: ["pt", "pr", "pb", "pl"],
  sideLabels: ["Padding top", "Padding right", "Padding bottom", "Padding left"],
  apart: "One value per side",
  together: "Back to one value for every side",
  disagree: "The sides disagree, so each one keeps its own field",
};

const MARGIN: Sides = {
  kind: "sides",
  label: "Margin",
  note: "Writes m-*, mx-* and my-*, or a side's own. Takes auto and negative steps.",
  reset: "Reset size to the style default",
  all: "m",
  axes: ["mx", "my"],
  sides: ["mt", "mr", "mb", "ml"],
  sideLabels: ["Margin top", "Margin right", "Margin bottom", "Margin left"],
  apart: "One value per side",
  together: "Back to one value for every side",
  disagree: "The sides disagree, so each one keeps its own field",
};

const RADIUS: Sides = {
  kind: "sides",
  label: "Radius",
  note: "Writes rounded-*, or a corner's own.",
  reset: "Reset radius to the style default",
  all: "rounded",
  axes: ["rounded-t", "rounded-b"],
  sides: ["rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
  sideLabels: ["Radius top left", "Radius top right", "Radius bottom right", "Radius bottom left"],
  apart: "Set each corner on its own",
  together: "Back to one radius for every corner",
  disagree: "The corners disagree, so each one keeps its own field",
};

const GAP: Scale = {
  kind: "scale",
  label: "Gap",
  reset: "Reset gap to the style default",
  prefix: "gap",
  tw: true,
  icon: <IconLayoutDistributeHorizontal size={12} stroke={1.75} />,
};

/** Alignment's own copy: a single 3×3 grid writes both axes at once. */
const ALIGNMENT_NOTE = "Writes justify-* and items-*.";
const ALIGNMENT_GRID_NOTE = "Writes justify-items-* and items-*, or place-items-*.";
const ALIGNMENT_RESET = "Reset alignment to the style default";
const DISTRIBUTION_RESET = "Reset distribution to the style default";

const ITEMS_OPTIONS = ["items-start", "items-center", "items-end"] as const;
const JUSTIFY_OPTIONS = ["justify-start", "justify-center", "justify-end", "justify-between", "justify-evenly"] as const;
const ITEMS_CLEAR = exactPattern([...ITEMS_OPTIONS, "items-stretch", "items-baseline"]);
const JUSTIFY_CLEAR = exactPattern([...JUSTIFY_OPTIONS]);

const DISTRIBUTION_ICON_OPTIONS = [
  { value: "justify-start", label: "Packed at the start", icon: <IconAlignLeft size={12} stroke={1.75} /> },
  { value: "justify-between", label: "Space between", icon: <IconLayoutDistributeHorizontal size={12} stroke={1.75} /> },
  { value: "justify-evenly", label: "Space evenly", icon: <IconArrowAutofitWidth size={12} stroke={1.75} /> },
] as const;

const TEXT_ALIGN: Exclusive = {
  kind: "exclusive",
  label: "Text align",
  reset: "Reset alignment to the style default",
  options: [
    { label: "Left", value: "text-left" },
    { label: "Center", value: "text-center" },
    { label: "Right", value: "text-right" },
    { label: "Justify", value: "text-justify" },
  ],
};

const TEXT_ALIGN_ICONS: Record<string, ReactNode> = {
  "text-left": <IconAlignLeft size={12} stroke={1.75} />,
  "text-center": <IconAlignCenter size={12} stroke={1.75} />,
  "text-right": <IconAlignRight size={12} stroke={1.75} />,
  "text-justify": <IconAlignJustified size={12} stroke={1.75} />,
};

const TEXT_TRANSFORM: Exclusive = {
  kind: "exclusive",
  label: "Text transform",
  note: "None writes normal-case.",
  reset: "Reset text transform to the style default",
  options: [
    { label: "Uppercase", value: "uppercase" },
    { label: "Lowercase", value: "lowercase" },
    { label: "Capitalize", value: "capitalize" },
    { label: "None", value: "normal-case" },
  ],
};

const DECORATION: Exclusive = {
  kind: "exclusive",
  label: "Decoration",
  note: "Writes underline or line-through. None writes no-underline.",
  reset: "Reset to default",
  options: [
    { label: "Underline", value: "underline" },
    { label: "Line through", value: "line-through" },
    { label: "None", value: "no-underline" },
  ],
};

const TRUNCATE: Exclusive = {
  kind: "exclusive",
  label: "Truncate",
  note: "Writes truncate for one line, line-clamp-* for more.",
  reset: "Reset to default",
  options: [
    { label: "One line", value: "truncate" },
    { label: "Two lines", value: "line-clamp-2" },
    { label: "Three lines", value: "line-clamp-3" },
    { label: "No wrap", value: "whitespace-nowrap" },
  ],
};

/** Tailwind's default font-size scale, for the greyed px next to each step. */
const TEXT_SIZE_PX: Record<string, number> = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  "2xl": 24,
  "3xl": 30,
  "4xl": 36,
};
const TEXT_SIZE_OPTIONS = Object.keys(TEXT_SIZE_PX).map((token) => ({
  label: token,
  value: `text-${token}`,
}));
const TEXT_SIZE_RESET = "Reset text size to the style default";

const FONT_FAMILY_OPTIONS = [
  { label: "Sans", value: "font-sans" },
  { label: "Serif", value: "font-serif" },
  { label: "Mono", value: "font-mono" },
];
const FONT_WEIGHT_OPTIONS = [
  "thin",
  "extralight",
  "light",
  "normal",
  "medium",
  "semibold",
  "bold",
  "extrabold",
  "black",
].map((weight) => ({ label: weight, value: `font-${weight}` }));
const TRACKING_OPTIONS = ["tighter", "tight", "normal", "wide", "wider", "widest"].map((step) => ({
  label: step,
  value: `tracking-${step}`,
}));
/** Tailwind's line-height multiplier per step, shown greyed next to the select. */
const LEADING_OPTIONS = [
  { label: "None", value: "leading-none", ratio: "1" },
  { label: "Tight", value: "leading-tight", ratio: "1.25" },
  { label: "Snug", value: "leading-snug", ratio: "1.375" },
  { label: "Normal", value: "leading-normal", ratio: "1.5" },
  { label: "Relaxed", value: "leading-relaxed", ratio: "1.625" },
  { label: "Loose", value: "leading-loose", ratio: "2" },
];

/** The reference's Appearance section, in its order: Opacity, Radius,
 *  Background, then the three border rows. */
const APPEARANCE_SECTION: Axis[] = [
  { kind: "scale", label: "Opacity", note: "Writes opacity-*", reset: "Reset opacity to the style default", prefix: "opacity" },
  RADIUS,
  { kind: "scale", label: "Background", reset: "Reset to default", prefix: "bg" },
  {
    kind: "scale",
    label: "Border color",
    reset: "Reset to default",
    prefix: "border",
    keep: ["border-solid", "border-dashed", "border-dotted", "border-double", "border-none"],
    colour: true,
  },
  {
    kind: "scale",
    label: "Border width",
    reset: "Reset size to the style default",
    prefix: "border",
    keep: ["border-solid", "border-dashed", "border-dotted", "border-double", "border-none"],
  },
  {
    kind: "exclusive",
    label: "Border style",
    note: "Writes border-solid, border-dashed, border-dotted, border-double or border-none.",
    reset: "Reset to default",
    options: [
      { label: "Solid", value: "border-solid" },
      { label: "Dashed", value: "border-dashed" },
      { label: "Dotted", value: "border-dotted" },
      { label: "Double", value: "border-double" },
      { label: "None", value: "border-none" },
    ],
  },
];

const DECORATION_AXES: Axis[] = [
  { kind: "scale", label: "Decoration color", reset: "Reset to default", prefix: "decoration", colour: true },
  { kind: "scale", label: "Thickness", reset: "Reset size to the style default", prefix: "decoration" },
];

/** The reference's Effects section: shadow and blur, then the four ring rows.
 *  Opacity and Background sit in Appearance there, not here. */
const EFFECTS_SECTION: Axis[] = [
  { kind: "scale", label: "Shadow", reset: "Reset to default", prefix: "shadow" },
  { kind: "scale", label: "Backdrop blur", reset: "Reset to default", prefix: "backdrop-blur" },
  { kind: "scale", label: "Ring color", reset: "Reset to default", prefix: "ring", keep: ["ring-offset"], colour: true },
  { kind: "scale", label: "Ring width", reset: "Reset size to the style default", prefix: "ring", keep: ["ring-offset"] },
  { kind: "scale", label: "Ring offset color", reset: "Reset to default", prefix: "ring-offset", colour: true },
  { kind: "scale", label: "Ring offset width", reset: "Reset offset to the style default", prefix: "ring-offset" },
];

/** Move writes translate-x and translate-y, so it is the same two-field row
 *  the Size and Padding rows use rather than a four-sided one. */
const MOVE = {
  rowLabel: "Move",
  reset: "Reset the move to the style default",
  left: { prefix: "translate-x", shortLabel: "X", name: "Move X" },
  right: { prefix: "translate-y", shortLabel: "Y", name: "Move Y" },
} as const;

const TRANSFORM_SECTION: Axis[] = [
  {
    kind: "exclusive",
    label: "Rotate",
    note: "Writes rotate-*.",
    reset: "Reset to default",
    options: [
      { label: "0\u00b0", value: "rotate-0" },
      { label: "1\u00b0", value: "rotate-1" },
      { label: "2\u00b0", value: "rotate-2" },
      { label: "3\u00b0", value: "rotate-3" },
      { label: "6\u00b0", value: "rotate-6" },
      { label: "12\u00b0", value: "rotate-12" },
      { label: "45\u00b0", value: "rotate-45" },
      { label: "90\u00b0", value: "rotate-90" },
      { label: "180\u00b0", value: "rotate-180" },
    ],
  },
  {
    kind: "exclusive",
    label: "Scale",
    note: "Writes scale-*.",
    reset: "Reset to default",
    options: [
      { label: "0%", value: "scale-0" },
      { label: "50%", value: "scale-50" },
      { label: "75%", value: "scale-75" },
      { label: "90%", value: "scale-90" },
      { label: "95%", value: "scale-95" },
      { label: "100%", value: "scale-100" },
      { label: "105%", value: "scale-105" },
      { label: "110%", value: "scale-110" },
      { label: "125%", value: "scale-125" },
      { label: "150%", value: "scale-150" },
    ],
  },
];

/** Tailwind's default spacing step: 1 unit = 0.25rem = 4px.
 *  shortcut: ignores a system that overrides --spacing; upgrade by reading
 *  the live system's spacing value if a per-system override ever matters here. */
const SPACING_PX = 4;

/** The root font size the rem leg of the unit cycle assumes.
 *  shortcut: ignores a page that sets html { font-size } away from the browser
 *  default; upgrade by reading the live root font size if that ever matters. */
const REM_PX = 16;

type ScaleMode = "tw" | "px" | "rem" | null;

function scaleMode(value: string): ScaleMode {
  if (/^-?\[-?\d+(\.\d+)?px\]$/.test(value)) return "px";
  if (/^-?\[-?\d+(\.\d+)?rem\]$/.test(value)) return "rem";
  if (/^-?\d+(\.\d+)?$/.test(value)) return "tw";
  return null;
}

/** "TW" for a Tailwind scale step, "PX" for a raw pixel length, "REM" for a
 *  raw rem one. The reference cycles all three (its unit button reads
 *  "Unit: TW. Switch to PX", then "Unit: PX. Switch to REM"). */
const unitFor = (value: string): Unit => {
  const mode = scaleMode(value);
  if (mode === "px") return "PX";
  if (mode === "rem") return "REM";
  return "TW";
};

const trimNumber = (n: number) => (Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100));

/** Swaps a scale value between its Tailwind step and the raw pixel length it
 *  resolves to, assuming the theme's default spacing step. Values the reference
 *  calls "where that makes sense" — auto, full, named keywords — pass through. */
function toggleScaleValue(value: string): string {
  const mode = scaleMode(value);
  const negative = value.startsWith("-");
  const sign = negative ? "-" : "";
  if (mode === "tw") {
    const px = Math.abs(Number.parseFloat(value)) * SPACING_PX;
    return `${sign}[${trimNumber(px)}px]`;
  }
  if (mode === "px") {
    const match = /\[(\d+(?:\.\d+)?)px\]$/.exec(value);
    const px = Number.parseFloat(match?.[1] ?? "0");
    return `${sign}[${trimNumber(px / REM_PX)}rem]`;
  }
  if (mode === "rem") {
    const match = /\[(\d+(?:\.\d+)?)rem\]$/.exec(value);
    const rem = Number.parseFloat(match?.[1] ?? "0");
    return `${sign}${trimNumber((rem * REM_PX) / SPACING_PX)}`;
  }
  return value;
}

/** A plain exclusive select, for the compact rows that pair two selects side by
 *  side (font family, weight, tracking…) without the usual reset affordance. */
function selectControl({
  label,
  options,
  classes,
  onChange,
}: {
  label: string;
  options: { label: string; value: string }[];
  classes: string[];
  onChange: (next: string[]) => void;
}) {
  const clear = exactPattern(options.map((option) => option.value));
  const current = options.find((option) => classes.includes(option.value))?.value ?? "";
  return (
    <select
      aria-label={label}
      value={current}
      onChange={(event) => onChange(replace(classes, clear, event.target.value ? [event.target.value] : []))}
      className="h-7 w-full min-w-0 rounded-[var(--app-radius-md)] bg-app-surface-sunken px-1.5 text-app-fg outline-none"
    >
      <option value="">Inherit</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

/** The reference keeps an axis's explanation on hover: "Hover the section title
 *  to read this. Nothing explanatory is drawn on the panel itself." */
function Note({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <span className="sr-only" title={text}>
      {text}
    </span>
  );
}

function ExclusiveRow({
  axis,
  classes,
  onChange,
}: {
  axis: Exclusive;
  classes: string[];
  onChange: (next: string[]) => void;
}) {
  const clear = exactPattern(axis.options.map((option) => option.value));
  const current = axis.options.find((option) => classes.includes(option.value))?.value ?? "";

  return (
    <>
      <ResettableRow
        label={axis.label}
        reset={axis.reset}
        onReset={() => onChange(replace(classes, clear, []))}
      >
        <select
          aria-label={axis.label}
          value={current}
          onChange={(event) =>
            onChange(replace(classes, clear, event.target.value ? [event.target.value] : []))
          }
          className="h-7 w-full min-w-0 max-w-[140px] rounded-[var(--app-radius-md)] bg-app-surface-sunken px-1.5 text-app-fg outline-none"
        >
          <option value="">Inherit</option>
          {axis.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </ResettableRow>
      <Note text={axis.gridNote && classes.includes("grid") ? axis.gridNote : axis.note} />
    </>
  );
}

function ScaleRow({
  axis,
  classes,
  onChange,
}: {
  axis: Scale;
  classes: string[];
  onChange: (next: string[]) => void;
}) {
  const clear = axis.colour
    ? colourPattern(axis.prefix, axis.keep)
    : prefixPattern([axis.prefix], axis.keep);
  const value = axis.colour
    ? colourOf(classes, axis.prefix, axis.keep)
    : valueOf(classes, axis.prefix);
  const unit = axis.tw ? unitFor(value) : axis.unit;

  return (
    <>
      <ResettableRow
        label={axis.label}
        reset={axis.reset}
        onReset={() => onChange(replace(classes, clear, []))}
      >
        <TokenField
          ariaLabel={axis.label}
          icon={axis.icon}
          unit={unit}
          onUnitClick={
            axis.tw && value
              ? () => onChange(replace(classes, clear, [prefixed(axis.prefix, toggleScaleValue(value))]))
              : undefined
          }
          value={value}
          onCommit={(next) => {
            const trimmed = next.trim();
            onChange(replace(classes, clear, trimmed ? [prefixed(axis.prefix, trimmed)] : []));
          }}
        />
      </ResettableRow>
      <Note text={axis.note} />
      {value.length > 24 && (
        <p className="text-app-fg-subtle">
          This value uses lengths the fields cannot hold. Edit the text instead.
        </p>
      )}
    </>
  );
}

/** W/H, Max W/Max H, Min W/Min H: two scale fields sharing one compact row. */
/** The selected element's rendered box, rounded as the reference prints it. */
function useMeasuredSize(enabled?: boolean) {
  const { selected } = useLayerSelection();
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);

  useEffect(() => {
    if (!enabled || !selected) return;
    const id = window.setTimeout(() => {
      const element = previewDocument().querySelector<HTMLElement>(`[data-layer-id="${selected.id}"]`);
      if (!element) return;
      const box = element.getBoundingClientRect();
      setSize({ width: Math.round(box.width), height: Math.round(box.height) });
    }, 60);
    return () => window.clearTimeout(id);
  }, [enabled, selected]);

  return enabled ? size : null;
}

/** "More type options": the reference's own name for the rest of Typography. */
function TypeOptions({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {open && children}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="h-7 self-start rounded-[var(--app-radius-md)] px-2 text-app-fg-muted hover:bg-app-surface-hover hover:text-app-fg"
      >
        {open ? "Fewer type options" : "More type options"}
      </button>
    </>
  );
}

function PairedScaleRow({
  rowLabel,
  reset,
  left,
  right,
  lockable,
  measure,
  classes,
  onChange,
}: {
  rowLabel: string;
  reset: string;
  left: { shortLabel: string; prefix: string; name?: string };
  right: { shortLabel: string; prefix: string; name?: string };
  lockable?: boolean;
  /** Read the element's own box when neither axis carries a class. */
  measure?: boolean;
  classes: string[];
  onChange: (next: string[]) => void;
}) {
  const [locked, setLocked] = useState(false);
  const leftClear = prefixPattern([left.prefix]);
  const rightClear = prefixPattern([right.prefix]);
  const leftValue = valueOf(classes, left.prefix);
  const rightValue = valueOf(classes, right.prefix);
  // An axis with no class of its own is fill-defined, and the reference shows
  // what it actually measures, in pixels: "H 32 PX".
  const measured = useMeasuredSize(measure);
  const leftShown = leftValue || (measured ? String(measured.width) : "");
  const rightShown = rightValue || (measured ? String(measured.height) : "");
  // Only the measured row can say where a missing value comes from: with no
  // h-* class of its own, the height is the one the Controls page owns.
  // shortcut: any measured layer without an h-* class reads as Controls-driven,
  // not only a control slot; upgrade when a layer knows which component owns it.
  const note = !measure
    ? undefined
    : leftValue && rightValue && leftValue !== rightValue
      ? "Width and height differ, so each keeps its own field"
      : leftValue && !rightValue
        ? "The height comes from Controls, so width keeps its own field"
        : undefined;

  const commit = (side: "left" | "right", raw: string) => {
    const trimmed = raw.trim();
    const spec = side === "left" ? left : right;
    const clear = side === "left" ? leftClear : rightClear;
    let next = replace(classes, clear, trimmed ? [prefixed(spec.prefix, trimmed)] : []);
    if (locked) {
      const otherSpec = side === "left" ? right : left;
      const otherClear = side === "left" ? rightClear : leftClear;
      next = replace(next, otherClear, trimmed ? [prefixed(otherSpec.prefix, trimmed)] : []);
    }
    onChange(next);
  };

  return (
    <>
      <CompactRow label={rowLabel}>
        <TokenField
          ariaLabel={left.name ?? `${rowLabel} ${left.shortLabel}`}
          compact
          icon={<span className="text-[9px]">{left.shortLabel}</span>}
          value={leftShown}
          unit={leftValue ? unitFor(leftValue) : "PX"}
          // Switching unit needs a value of its own to switch: an axis showing its
          // measured size has no class to rewrite, so the unit stays a label.
          onUnitClick={leftValue ? () => commit("left", toggleScaleValue(leftValue)) : undefined}
          onCommit={(next) => commit("left", next)}
        />
        <TokenField
          ariaLabel={right.name ?? `${rowLabel} ${right.shortLabel}`}
          compact
          icon={<span className="text-[9px]">{right.shortLabel}</span>}
          value={rightShown}
          unit={rightValue ? unitFor(rightValue) : "PX"}
          onUnitClick={rightValue ? () => commit("right", toggleScaleValue(rightValue)) : undefined}
          onCommit={(next) => commit("right", next)}
        />
        {lockable && (
          <IconButton
            label={
              locked
                ? "Edit width and height separately"
                : "One value for both width and height"
            }
            active={locked}
            onClick={() => setLocked((previous) => !previous)}
          >
            {locked ? <IconLock size={12} stroke={1.75} /> : <IconLockOpen size={12} stroke={1.75} />}
          </IconButton>
        )}
        <ResetButton
          label={reset}
          onReset={() => onChange(replace(replace(classes, leftClear, []), rightClear, []))}
        />
      </CompactRow>
      <Note text={note} />
    </>
  );
}

/** Padding and margin: a horizontal and a vertical field by default, with a
 *  box icon that expands to the four sides when they need to disagree. */
function SidesRows({
  axis,
  classes,
  onChange,
}: {
  axis: Sides;
  classes: string[];
  onChange: (next: string[]) => void;
}) {
  const family = [axis.all, ...axis.axes, ...axis.sides];
  const clear = prefixPattern(family);
  const perSide = axis.sides.map((prefix) => valueOf(classes, prefix));
  const written = perSide.filter(Boolean);
  // "The sides disagree, so each one keeps its own field."
  const disagree = written.length > 0 && new Set(written).size !== 1;
  const [apart, setApart] = useState(disagree);
  const open = apart || disagree;

  const axisValue = (prefix: string) => valueOf(classes, prefix) || valueOf(classes, axis.all);

  const setAxisValue = (prefix: string, raw: string) => {
    const trimmed = raw.trim();
    const otherAxis = prefix === axis.axes[0] ? axis.axes[1] : axis.axes[0];
    const otherValue = axisValue(otherAxis);
    const additions = [
      trimmed ? prefixed(prefix, trimmed) : null,
      otherValue ? prefixed(otherAxis, otherValue) : null,
    ].filter((name): name is string => name !== null);
    onChange(replace(classes, clear, additions));
  };

  const setSide = (index: number, value: string) => {
    const next = [...perSide];
    next[index] = value.trim();
    const additions = axis.sides
      .map((prefix, i) => (next[i] ? prefixed(prefix, next[i]) : null))
      .filter((name): name is string => name !== null);
    onChange(replace(classes, clear, additions));
  };

  return (
    <>
      {open ? (
        axis.sides.map((prefix, index) => (
          <ResettableRow
            key={prefix}
            label={axis.sideLabels[index]}
            reset={axis.reset}
            onReset={() => onChange(replace(classes, clear, []))}
          >
            <TokenField
              ariaLabel={axis.sideLabels[index]}
              compact
              value={perSide[index] || valueOf(classes, axis.all)}
              unit={unitFor(perSide[index] || valueOf(classes, axis.all))}
              onUnitClick={
                perSide[index] || valueOf(classes, axis.all)
                  ? () => setSide(index, toggleScaleValue(perSide[index] || valueOf(classes, axis.all)))
                  : undefined
              }
              onCommit={(next) => setSide(index, next)}
            />
          </ResettableRow>
        ))
      ) : (
        <CompactRow label={axis.label}>
          <TokenField
            ariaLabel={`${axis.label} horizontal`}
            compact
            icon={<IconArrowsLeftRight size={12} stroke={1.75} />}
            value={axisValue(axis.axes[0])}
            unit={unitFor(axisValue(axis.axes[0]))}
            onUnitClick={
              axisValue(axis.axes[0])
                ? () => setAxisValue(axis.axes[0], toggleScaleValue(axisValue(axis.axes[0])))
                : undefined
            }
            onCommit={(next) => setAxisValue(axis.axes[0], next)}
          />
          <TokenField
            ariaLabel={`${axis.label} vertical`}
            compact
            icon={<IconArrowsUpDown size={12} stroke={1.75} />}
            value={axisValue(axis.axes[1])}
            unit={unitFor(axisValue(axis.axes[1]))}
            onUnitClick={
              axisValue(axis.axes[1])
                ? () => setAxisValue(axis.axes[1], toggleScaleValue(axisValue(axis.axes[1])))
                : undefined
            }
            onCommit={(next) => setAxisValue(axis.axes[1], next)}
          />
          <IconButton label={axis.apart} onClick={() => setApart(true)}>
            <IconBoxModel size={12} stroke={1.75} />
          </IconButton>
          <ResetButton label={axis.reset} onReset={() => onChange(replace(classes, clear, []))} />
        </CompactRow>
      )}
      {open && (
        <button
          type="button"
          onClick={() => setApart(false)}
          className="text-left text-app-fg-subtle hover:text-app-fg"
        >
          {axis.together}
        </button>
      )}
      <Note text={disagree ? axis.disagree : axis.note} />
    </>
  );
}

const FLOW_OPTIONS: { label: string; classes: string[] }[] = [
  { label: "Flex H", classes: ["flex", "flex-row"] },
  { label: "Flex V", classes: ["flex", "flex-col"] },
  { label: "Inline flex H", classes: ["inline-flex", "flex-row"] },
  { label: "Inline flex V", classes: ["inline-flex", "flex-col"] },
  { label: "Block", classes: ["block"] },
  { label: "Inline block", classes: ["inline-block"] },
  { label: "Grid", classes: ["grid"] },
];
const FLOW_CLEAR = exactPattern([
  "block",
  "inline-block",
  "flex",
  "inline-flex",
  "grid",
  "flex-row",
  "flex-row-reverse",
  "flex-col",
  "flex-col-reverse",
]);
const FLOW_RESET = "Reset flow to the style default";

/** Display and direction, combined: "writes an icon then the compound value",
 *  matching the reference's single Flow select. */
function FlowRow({ classes, onChange }: { classes: string[]; onChange: (next: string[]) => void }) {
  const current = FLOW_OPTIONS.find((option) => option.classes.every((name) => classes.includes(name)));
  const vertical = current?.classes.includes("flex-col") ?? false;

  return (
    <ResettableRow
      label="Flow"
      reset={FLOW_RESET}
      onReset={() => onChange(replace(classes, FLOW_CLEAR, []))}
    >
      <div className="flex h-7 w-full min-w-0 max-w-[140px] items-center gap-1.5 rounded-[var(--app-radius-md)] bg-app-surface-sunken px-1.5">
        <span className="shrink-0 text-app-fg-subtle">
          {vertical ? <IconArrowDown size={12} stroke={1.75} /> : <IconArrowRight size={12} stroke={1.75} />}
        </span>
        <select
          aria-label="Flow"
          value={current?.label ?? ""}
          onChange={(event) => {
            const option = FLOW_OPTIONS.find((candidate) => candidate.label === event.target.value);
            onChange(replace(classes, FLOW_CLEAR, option?.classes ?? []));
          }}
          className="h-full w-full min-w-0 bg-transparent text-app-fg outline-none"
        >
          <option value="">Inherit</option>
          {FLOW_OPTIONS.map((option) => (
            <option key={option.label} value={option.label}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </ResettableRow>
  );
}

/** The 3×3 box-alignment grid: each cell writes items-* and justify-* together. */
function AlignGrid({ classes, onChange }: { classes: string[]; onChange: (next: string[]) => void }) {
  const row = ITEMS_OPTIONS.findIndex((name) => classes.includes(name));
  const col = JUSTIFY_OPTIONS.slice(0, 3).findIndex((name) => classes.includes(name));
  const cellRefs = useRef(new Map<string, HTMLButtonElement>());

  const setAlign = (r: number, c: number) => {
    onChange(replace(replace(classes, ITEMS_CLEAR, [ITEMS_OPTIONS[r]]), JUSTIFY_CLEAR, [JUSTIFY_OPTIONS[c]]));
    cellRefs.current.get(`${r}-${c}`)?.focus();
  };

  // Arrow keys move AND select, like any native radio group.
  const onCellKeyDown = (event: React.KeyboardEvent, r: number, c: number) => {
    const moves: Record<string, [number, number]> = {
      ArrowRight: [0, 1],
      ArrowLeft: [0, -1],
      ArrowDown: [1, 0],
      ArrowUp: [-1, 0],
    };
    const delta = moves[event.key];
    if (!delta) return;
    event.preventDefault();
    const nextRow = Math.min(Math.max(r + delta[0], 0), ITEMS_OPTIONS.length - 1);
    const nextCol = Math.min(Math.max(c + delta[1], 0), 2);
    setAlign(nextRow, nextCol);
  };

  return (
    <div className="flex items-center gap-1">
      <div
        role="radiogroup"
        aria-label="Alignment"
        className="grid grid-cols-3 gap-1 rounded-[var(--app-radius-md)] bg-app-surface-sunken p-1.5"
      >
        {ITEMS_OPTIONS.map((itemsClass, r) =>
          JUSTIFY_OPTIONS.slice(0, 3).map((justifyClass, c) => {
            const active = r === row && c === col;
            // No selection yet: the top-left cell anchors the group's tab stop.
            const tabbable = active || (row === -1 && r === 0 && c === 0);
            return (
              <button
                key={`${itemsClass}-${justifyClass}`}
                ref={(element) => {
                  if (element) cellRefs.current.set(`${r}-${c}`, element);
                  else cellRefs.current.delete(`${r}-${c}`);
                }}
                type="button"
                role="radio"
                aria-checked={active}
                aria-label={`Align ${itemsClass.replace("items-", "")} ${justifyClass.replace("justify-", "")}`}
                tabIndex={tabbable ? 0 : -1}
                onClick={() => setAlign(r, c)}
                onKeyDown={(event) => onCellKeyDown(event, r, c)}
                className="grid h-4 w-4 place-items-center rounded-[var(--app-radius-sm)] hover:bg-app-surface-hover"
              >
                <span className={active ? "h-1 w-3 rounded-full bg-app-fg" : "size-1 rounded-full bg-app-fg-subtle"} />
              </button>
            );
          }),
        )}
      </div>
      <ResetButton
        label={ALIGNMENT_RESET}
        onReset={() => onChange(replace(replace(classes, ITEMS_CLEAR, []), JUSTIFY_CLEAR, []))}
      />
    </div>
  );
}

/** Distribution's 3 icons: packed, space-between and space-evenly — the
 *  positional start/center/end already live on the alignment grid's column. */
function DistributionIcons({ classes, onChange }: { classes: string[]; onChange: (next: string[]) => void }) {
  const current = JUSTIFY_OPTIONS.find((name) => classes.includes(name)) ?? "";

  return (
    <div className="flex items-center gap-1">
      <IconSegmented
        label="Distribution"
        value={current}
        options={DISTRIBUTION_ICON_OPTIONS}
        onChange={(value) => onChange(replace(classes, JUSTIFY_CLEAR, [value]))}
      />
      <ResetButton label={DISTRIBUTION_RESET} onReset={() => onChange(replace(classes, JUSTIFY_CLEAR, []))} />
    </div>
  );
}

/** The font-size select, with Tailwind's default px alongside the step. */
function TextSizeRow({ classes, onChange }: { classes: string[]; onChange: (next: string[]) => void }) {
  const clear = exactPattern(TEXT_SIZE_OPTIONS.map((option) => option.value));
  const current = TEXT_SIZE_OPTIONS.find((option) => classes.includes(option.value));

  return (
    <ResettableRow label="Size" reset={TEXT_SIZE_RESET} onReset={() => onChange(replace(classes, clear, []))}>
      <select
        aria-label="Text size"
        value={current?.value ?? ""}
        onChange={(event) => onChange(replace(classes, clear, event.target.value ? [event.target.value] : []))}
        className="h-7 w-[84px] rounded-[var(--app-radius-md)] bg-app-surface-sunken px-1.5 text-app-fg outline-none"
      >
        <option value="">Inherit</option>
        {TEXT_SIZE_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {current && <span className="shrink-0 text-app-fg-subtle">{TEXT_SIZE_PX[current.label]}px</span>}
    </ResettableRow>
  );
}

/** Text color: swatch, the editable token (and its optional /opacity), then a
 *  reset. shortcut: the swatch stays neutral rather than resolving the token's
 *  real color — Tailwind can't generate a utility for an arbitrary runtime
 *  string, and inline styles are off the table here; upgrade by matching
 *  against the system's own known token list if that ever lands in this file. */
function TextColorRow({ classes, onChange }: { classes: string[]; onChange: (next: string[]) => void }) {
  const keep = [...TEXT_ALIGN.options.map((option) => option.value), ...TEXT_SIZE_OPTIONS.map((option) => option.value)];
  const clear = prefixPattern(["text"], keep);
  // text-sm is the size axis's, not this one's.
  const raw = valueOfExcept(classes, "text", keep);
  const opacitySplit = /^(.*)\/(\d+)$/.exec(raw);
  const token = opacitySplit ? opacitySplit[1] : raw;
  const opacity = opacitySplit ? opacitySplit[2] : "";

  const commit = (nextToken: string, nextOpacity: string) => {
    const value = nextToken ? (nextOpacity ? `${nextToken}/${nextOpacity}` : nextToken) : "";
    onChange(replace(classes, clear, value ? [prefixed("text", value)] : []));
  };

  return (
    <CompactRow label="Text color">
      <span aria-hidden className="size-4 shrink-0 rounded-full border border-app-line-strong bg-app-surface-sunken" />
      <input
        aria-label="Text color token"
        defaultValue={token}
        key={token}
        placeholder="—"
        onBlur={(event) => commit(event.target.value.trim(), opacity)}
        onKeyDown={(event) => {
          if (event.key === "Enter") (event.target as HTMLInputElement).blur();
        }}
        className="w-[72px] min-w-0 truncate bg-transparent text-app-fg outline-none placeholder:text-app-fg-subtle"
      />
      <input
        aria-label="Text color opacity"
        defaultValue={opacity}
        key={`opacity-${opacity}`}
        placeholder="—"
        onBlur={(event) => commit(token, event.target.value.trim())}
        onKeyDown={(event) => {
          if (event.key === "Enter") (event.target as HTMLInputElement).blur();
        }}
        className="w-6 shrink-0 bg-transparent text-right text-app-fg outline-none placeholder:text-app-fg-subtle"
      />
      <span className="shrink-0 text-app-fg-subtle">%</span>
      <ResetButton label="Reset icon color to the style default" onReset={() => commit("", "")} />
    </CompactRow>
  );
}

const LAYOUT_W_H = {
  left: { shortLabel: "W", prefix: "w" },
  right: { shortLabel: "H", prefix: "h" },
};
const LAYOUT_MAX = {
  left: { shortLabel: "Max W", prefix: "max-w", name: "Max width" },
  right: { shortLabel: "Max H", prefix: "max-h", name: "Max height" },
};
const LAYOUT_MIN = {
  left: { shortLabel: "Min W", prefix: "min-w", name: "Min width" },
  right: { shortLabel: "Min H", prefix: "min-h", name: "Min height" },
};

/** The reference's per-element axes, over the selected layer's own classes. */
export function LayerStyle() {
  const { selected, setClasses } = useLayerSelection();
  if (!selected) return null;

  const classes = selected.classes;
  const onChange = setClasses;

  return (
    <>
      <PanelSection title="Layout">
        <FlowRow classes={classes} onChange={onChange} />
        <PairedScaleRow
          rowLabel="Size"
          reset="Reset size to the style default"
          left={LAYOUT_W_H.left}
          right={LAYOUT_W_H.right}
          lockable
          measure
          classes={classes}
          onChange={onChange}
        />
        <PairedScaleRow
          rowLabel="Max size"
          reset="Reset size to the style default"
          left={LAYOUT_MAX.left}
          right={LAYOUT_MAX.right}
          classes={classes}
          onChange={onChange}
        />
        <PairedScaleRow
          rowLabel="Min size"
          reset="Reset size to the style default"
          left={LAYOUT_MIN.left}
          right={LAYOUT_MIN.right}
          classes={classes}
          onChange={onChange}
        />
        <PairedRow
          left={{ label: "Alignment", control: <AlignGrid classes={classes} onChange={onChange} /> }}
          right={{ label: "Distribution", control: <DistributionIcons classes={classes} onChange={onChange} /> }}
        />
        <Note text={classes.includes("grid") ? ALIGNMENT_GRID_NOTE : ALIGNMENT_NOTE} />
        <ScaleRow axis={GAP} classes={classes} onChange={onChange} />
        <SidesRows axis={SPACE} classes={classes} onChange={onChange} />
        <SidesRows axis={MARGIN} classes={classes} onChange={onChange} />
      </PanelSection>

      <PanelSection title="Typography">
        <TextColorRow classes={classes} onChange={onChange} />
        <TextSizeRow classes={classes} onChange={onChange} />
        <PairedRow
          left={{
            label: "Font family",
            control: selectControl({ label: "Font family", options: FONT_FAMILY_OPTIONS, classes, onChange }),
          }}
          right={{
            label: "Weight",
            control: selectControl({ label: "Weight", options: FONT_WEIGHT_OPTIONS, classes, onChange }),
          }}
        />
        <PairedRow
          left={{
            label: "Line height",
            control: (
              <div className="flex items-center gap-1">
                {selectControl({ label: "Line height", options: LEADING_OPTIONS, classes, onChange })}
                {(() => {
                  const current = LEADING_OPTIONS.find((option) => classes.includes(option.value));
                  return current && <span className="shrink-0 text-app-fg-subtle">×{current.ratio}</span>;
                })()}
              </div>
            ),
          }}
          right={{
            label: "Tracking",
            control: selectControl({ label: "Tracking", options: TRACKING_OPTIONS, classes, onChange }),
          }}
        />
        <PairedRow
          left={{
            label: "Text align",
            control: (
              <IconSegmented
                label="Text align"
                value={TEXT_ALIGN.options.find((option) => classes.includes(option.value))?.value ?? ""}
                options={TEXT_ALIGN.options.map((option) => ({
                  value: option.value,
                  label: option.label,
                  icon: TEXT_ALIGN_ICONS[option.value],
                }))}
                onChange={(value) =>
                  onChange(replace(classes, exactPattern(TEXT_ALIGN.options.map((option) => option.value)), [value]))
                }
              />
            ),
          }}
          right={{
            label: "Text transform",
            control: selectControl({
              label: "Text transform",
              options: TEXT_TRANSFORM.options,
              classes,
              onChange,
            }),
          }}
        />
        {/* The reference keeps decoration and truncation out of the section
            and behind this button, so Typography ends at Text transform. */}
        <TypeOptions>
          <ExclusiveRow axis={DECORATION} classes={classes} onChange={onChange} />
          <ExclusiveRow axis={TRUNCATE} classes={classes} onChange={onChange} />
          {DECORATION_AXES.map((axis) =>
            axis.kind === "scale" ? (
              <ScaleRow key={axis.label} axis={axis} classes={classes} onChange={onChange} />
            ) : null,
          )}
        </TypeOptions>
      </PanelSection>

      <PanelSection title="Appearance">
        {APPEARANCE_SECTION.map((axis) =>
          axis.kind === "exclusive" ? (
            <ExclusiveRow key={axis.label} axis={axis} classes={classes} onChange={onChange} />
          ) : axis.kind === "scale" ? (
            <ScaleRow key={axis.label} axis={axis} classes={classes} onChange={onChange} />
          ) : (
            <SidesRows key={axis.label} axis={axis} classes={classes} onChange={onChange} />
          ),
        )}
      </PanelSection>

      <PanelSection title="Effects">
        {EFFECTS_SECTION.map((axis) =>
          axis.kind === "scale" ? (
            <ScaleRow key={axis.label} axis={axis} classes={classes} onChange={onChange} />
          ) : null,
        )}
      </PanelSection>

      {/* The reference closes the style sections with Transform: one Move row,
          then Rotate and Scale. */}
      <PanelSection title="Transform">
        <PairedScaleRow
          rowLabel={MOVE.rowLabel}
          reset={MOVE.reset}
          left={MOVE.left}
          right={MOVE.right}
          classes={classes}
          onChange={onChange}
        />
        {TRANSFORM_SECTION.map((axis) =>
          axis.kind === "exclusive" ? (
            <ExclusiveRow key={axis.label} axis={axis} classes={classes} onChange={onChange} />
          ) : null,
        )}
      </PanelSection>

      <CollapsibleSection title="States" defaultOpen={false}>
        <PanelRow label="Rest">The element at rest</PanelRow>
        <p className="text-app-fg-subtle">Hover the element on the canvas to see this state.</p>
        <p className="text-app-fg-subtle">Tab to the element on the canvas to see this state.</p>
        <p className="text-app-fg-subtle">
          Nothing on this element comes from a rule you can edit here. Select the component around
          it to edit that instead.
        </p>
      </CollapsibleSection>
    </>
  );
}
