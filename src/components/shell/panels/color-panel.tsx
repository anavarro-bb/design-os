"use client";

import {
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { useTheme } from "next-themes";
import {
  IconColorPicker,
  IconCopy,
  IconMoon,
  IconPlus,
  IconSun,
  IconX,
} from "@tabler/icons-react";
import {
  flipStops,
  gradientCss,
  isGradient,
  validateColour,
  validateGradient,
  validateTokenName,
  type Gradient,
} from "@/lib/color-value";
import { useSystem } from "@/lib/system-store";
import { CHECKER } from "@/components/shell/canvas-surface";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { BASE_COLORS } from "@/lib/themes-manifest";
import {
  CollapsibleSection,
  CollapsibleSectionWithAction,
  IconButton,
  InfoHint,
  PanelRow,
  PanelSection,
  TokenField,
} from "./primitives";

const CORE_TOKENS = [
  "background",
  "foreground",
  "card",
  "card-foreground",
  "popover",
  "popover-foreground",
  "primary",
  "primary-foreground",
  "secondary",
  "secondary-foreground",
  "muted",
  "muted-foreground",
  "accent",
  "accent-foreground",
  "destructive",
  "border",
  "input",
  "ring",
] as const;

const CHART_TOKENS = ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"] as const;

/** Reserved slots the panel doesn't surface its own row for (yet), so a
 *  persisted override never gets mistaken for a user's custom token. */
const RESERVED_EXTRA_TOKENS = ["decoration", "ring-offset"] as const;

/** The reference groups the tokens and says what each group is for. The
 *  description is read on hover of the group's title — "Hover the section
 *  title to read this. Nothing explanatory is drawn on the panel itself." */
const GROUPS: { title: string; hint: string; tokens: string[] }[] = [
  {
    title: "Base",
    hint: "The page itself, and the text on it.",
    tokens: ["background", "foreground"],
  },
  {
    title: "Card & Popover",
    hint: "Raised surfaces: cards, popovers, dropdowns, dialogs.",
    tokens: ["card", "card-foreground", "popover", "popover-foreground"],
  },
  {
    title: "Primary, secondary, muted, accent",
    hint: "The four semantic fills every component variant is built from.",
    tokens: [
      "primary",
      "primary-foreground",
      "secondary",
      "secondary-foreground",
      "muted",
      "muted-foreground",
      "accent",
      "accent-foreground",
    ],
  },
  { title: "Destructive", hint: "Delete actions and error states.", tokens: ["destructive"] },
  {
    title: "Border, input, ring",
    hint: "Field outlines and the focus ring.",
    tokens: ["border", "input", "ring"],
  },
];

const EMPTY_GRADIENT: Gradient = {
  type: "linear",
  angle: 90,
  stops: ["oklch(0.9 0 0)", "oklch(0.6 0 0)", "oklch(0.3 0 0)"],
};

/** Defaults mirrored from src/styles/preview-theme.css, used when a theme has no override yet. */
const DEFAULTS: Record<"light" | "dark", Record<string, string>> = {
  light: {
    background: "oklch(1 0 0)",
    foreground: "oklch(0.145 0 0)",
    card: "oklch(1 0 0)",
    "card-foreground": "oklch(0.145 0 0)",
    popover: "oklch(1 0 0)",
    "popover-foreground": "oklch(0.145 0 0)",
    primary: "oklch(0.205 0 0)",
    "primary-foreground": "oklch(0.985 0 0)",
    secondary: "oklch(0.97 0 0)",
    "secondary-foreground": "oklch(0.205 0 0)",
    muted: "oklch(0.97 0 0)",
    "muted-foreground": "oklch(0.556 0 0)",
    accent: "oklch(0.97 0 0)",
    "accent-foreground": "oklch(0.205 0 0)",
    destructive: "oklch(0.577 0.245 27.325)",
    border: "oklch(0.922 0 0)",
    input: "oklch(0.922 0 0)",
    ring: "oklch(0.708 0 0)",
    "chart-1": "oklch(0.87 0 0)",
    "chart-2": "oklch(0.556 0 0)",
    "chart-3": "oklch(0.439 0 0)",
    "chart-4": "oklch(0.371 0 0)",
    "chart-5": "oklch(0.269 0 0)",
  },
  dark: {
    background: "oklch(0.145 0 0)",
    foreground: "oklch(0.985 0 0)",
    card: "oklch(0.205 0 0)",
    "card-foreground": "oklch(0.985 0 0)",
    popover: "oklch(0.205 0 0)",
    "popover-foreground": "oklch(0.985 0 0)",
    primary: "oklch(0.922 0 0)",
    "primary-foreground": "oklch(0.205 0 0)",
    secondary: "oklch(0.269 0 0)",
    "secondary-foreground": "oklch(0.985 0 0)",
    muted: "oklch(0.269 0 0)",
    "muted-foreground": "oklch(0.708 0 0)",
    accent: "oklch(0.269 0 0)",
    "accent-foreground": "oklch(0.985 0 0)",
    destructive: "oklch(0.704 0.191 22.216)",
    border: "oklch(1 0 0 / 10%)",
    input: "oklch(1 0 0 / 15%)",
    ring: "oklch(0.556 0 0)",
    "chart-1": "oklch(0.87 0 0)",
    "chart-2": "oklch(0.556 0 0)",
    "chart-3": "oklch(0.439 0 0)",
    "chart-4": "oklch(0.371 0 0)",
    "chart-5": "oklch(0.269 0 0)",
  },
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Parses a canonical oklch(...) string back into its L/C/H/alpha components. */
function parseOklch(value: string): { l: number; c: number; h: number; a: number } | null {
  const match = value
    .trim()
    .match(/^oklch\(\s*([\d.]+)%?\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+)%?)?\s*\)$/);
  if (!match) return null;
  return {
    l: Number.parseFloat(match[1]),
    c: Number.parseFloat(match[2]),
    h: Number.parseFloat(match[3]),
    a: match[4] ? Number.parseFloat(match[4]) / 100 : 1,
  };
}

function formatOklch(l: number, c: number, h: number, a: number): string {
  const base = `oklch(${l.toFixed(3)} ${c.toFixed(3)} ${h.toFixed(1)}`;
  return a < 1 ? `${base} / ${Math.round(a * 100)}%)` : `${base})`;
}

// shortcut: approximate sRGB-to-OKLCH via the standard OKLab matrices (Björn Ottosson's
// reference constants); good enough for eyedropper picks, not a colour-managed pipeline.
// Upgrade to a real colour library if this ever needs to be colorimetrically exact.
function hexToOklch(hex: string): { l: number; c: number; h: number } {
  const n = Number.parseInt(hex.replace("#", ""), 16);
  const srgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => v / 255);
  const lin = srgb.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  const [r, g, b] = lin;
  const l_ = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m_ = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s_ = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;
  const l3 = Math.cbrt(l_);
  const m3 = Math.cbrt(m_);
  const s3 = Math.cbrt(s_);
  const L = 0.2104542553 * l3 + 0.793617785 * m3 - 0.0040720468 * s3;
  const A = 1.9779984951 * l3 - 2.428592205 * m3 + 0.4505937099 * s3;
  const B = 0.0259040371 * l3 + 0.7827717662 * m3 - 0.808675766 * s3;
  const c = Math.sqrt(A * A + B * B);
  const hRaw = (Math.atan2(B, A) * 180) / Math.PI;
  return { l: L, c, h: hRaw < 0 ? hRaw + 360 : hRaw };
}

if (process.env.NODE_ENV !== "production") {
  const white = hexToOklch("#ffffff");
  console.assert(Math.abs(white.l - 1) < 0.01, "hexToOklch: white should resolve to L≈1");
}

/** The gradient type/angle/stops editor, shared by the custom-colour form and the picker popover. */
function GradientEditor({
  gradient,
  onChange,
}: {
  gradient: Gradient;
  onChange: (next: Gradient) => void;
}) {
  return (
    <>
      <PanelRow label="Gradient type">
        <select
          aria-label="Gradient type"
          value={gradient.type}
          onChange={(event) =>
            onChange({ ...gradient, type: event.target.value as Gradient["type"] })
          }
          className="h-7 w-[140px] rounded-[var(--app-radius-md)] bg-app-surface-sunken px-1.5 text-app-fg outline-none"
        >
          {(["linear", "radial", "conic"] as const).map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </PanelRow>
      {gradient.type !== "radial" && (
        <PanelRow label="Angle">
          <TokenField
            ariaLabel="Gradient angle"
            unit="deg"
            value={gradient.angle}
            onCommit={(next) => {
              const parsed = Number.parseFloat(next);
              if (Number.isFinite(parsed)) onChange({ ...gradient, angle: parsed });
            }}
          />
        </PanelRow>
      )}
      {(["from", "via", "to"] as const).map((stop, index) => (
        <PanelRow key={stop} label={stop}>
          <TokenField
            ariaLabel={`Gradient ${stop}`}
            value={gradient.stops[index]}
            onCommit={(next) => {
              const stops = [...gradient.stops] as Gradient["stops"];
              stops[index] = next;
              onChange({ ...gradient, stops });
            }}
          />
        </PanelRow>
      ))}
      <div className="flex gap-1">
        <button
          type="button"
          onClick={() => onChange(flipStops(gradient))}
          className="h-7 flex-1 rounded-[var(--app-radius-md)] bg-app-surface-sunken text-app-fg hover:bg-app-surface-hover"
        >
          Flip stops
        </button>
        <button
          type="button"
          onClick={() =>
            onChange({
              ...gradient,
              stops: [gradient.stops[0], gradient.stops[1], gradient.stops[1]],
            })
          }
          className="h-7 flex-1 rounded-[var(--app-radius-md)] bg-app-surface-sunken text-app-fg hover:bg-app-surface-hover"
        >
          Add stop
        </button>
      </div>
      <p className="text-app-fg-subtle">Tailwind&apos;s from, via and to take three stops</p>
      <span
        aria-hidden
        className="h-6 w-full rounded-[var(--app-radius-sm)] border border-app-line"
        style={{ background: gradientCss(gradient) }}
      />
    </>
  );
}

/** What the popover holds: fill type, the solid picker (areas + alpha +
 *  eyedropper), or gradients. Mounted only while open, so it reads the token's
 *  current value every time the swatch is clicked. */
function ColorPickerFields({
  value,
  onCommit,
  onClose,
}: {
  value: string;
  onCommit: (next: string) => void;
  onClose: () => void;
}) {
  const parsed = parseOklch(value);
  const [fillType, setFillType] = useState<"Solid color" | "Gradients">(
    isGradient(value) ? "Gradients" : "Solid color",
  );
  const [l, setL] = useState(parsed?.l ?? 0.6);
  const [c, setC] = useState(parsed?.c ?? 0.12);
  const [h, setH] = useState(parsed?.h ?? 250);
  const [alpha, setAlpha] = useState(parsed?.a ?? 1);
  const [gradient, setGradient] = useState<Gradient>(EMPTY_GRADIENT);
  const [error, setError] = useState<string | null>(null);
  const [dropError, setDropError] = useState<string | null>(null);

  const commitSolid = (nl: number, nc: number, nh: number, na: number) => {
    const next = formatOklch(nl, nc, nh, na);
    const problem = validateColour(next);
    setError(problem);
    if (!problem) onCommit(next);
  };

  const commitGradient = (next: Gradient) => {
    setGradient(next);
    const problem = validateGradient(next);
    setError(problem);
    if (!problem) onCommit(gradientCss(next));
  };

  const dragArea = (update: (x: number, y: number) => void) => (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.type === "pointermove" && event.buttons !== 1) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const rect = event.currentTarget.getBoundingClientRect();
    update(
      clamp((event.clientX - rect.left) / rect.width, 0, 1),
      clamp((event.clientY - rect.top) / rect.height, 0, 1),
    );
  };

  const onLightnessChroma = dragArea((x, y) => {
    const nc = x * 0.37;
    const nl = 1 - y;
    setC(nc);
    setL(nl);
    commitSolid(nl, nc, h, alpha);
  });

  const onHue = dragArea((x) => {
    const nh = x * 360;
    setH(nh);
    commitSolid(l, c, nh, alpha);
  });

  const pickWithEyedropper = async () => {
    type EyeDropperCtor = new () => { open: () => Promise<{ sRGBHex: string }> };
    const Ctor = (window as unknown as { EyeDropper?: EyeDropperCtor }).EyeDropper;
    if (!Ctor) {
      setDropError("The eyedropper could not be opened.");
      return;
    }
    try {
      const result = await new Ctor().open();
      const next = hexToOklch(result.sRGBHex);
      setL(next.l);
      setC(next.c);
      setH(next.h);
      commitSolid(next.l, next.c, next.h, alpha);
      setDropError(null);
    } catch {
      setDropError("The eyedropper could not be opened.");
    }
  };

  return (
    <>
      <div className="mb-2 flex items-center justify-between">
        <div role="radiogroup" aria-label="Fill type" className="flex gap-1">
          {(["Solid color", "Gradients"] as const).map((option) => (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={fillType === option}
              onClick={() => setFillType(option)}
              className={`h-6 rounded-[var(--app-radius-sm)] px-1.5 ${
                fillType === option
                  ? "bg-app-surface-active text-app-fg"
                  : "text-app-fg-subtle hover:bg-app-surface-hover"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label="Close color picker"
          onClick={onClose}
          className="grid size-5 shrink-0 place-items-center rounded-[var(--app-radius-sm)] text-app-fg-subtle hover:bg-app-surface-hover hover:text-app-fg"
        >
          <IconX size={12} stroke={1.75} />
        </button>
      </div>

      {fillType === "Solid color" ? (
        <>
          <div
            aria-label="Lightness and chroma"
            onPointerDown={onLightnessChroma}
            onPointerMove={onLightnessChroma}
            style={{
              background: `linear-gradient(to top, oklch(0 0 0), transparent), linear-gradient(to right, oklch(1 0 0), oklch(0.7 0.25 ${h}))`,
            }}
            className="mb-2 h-24 w-full cursor-crosshair rounded-[var(--app-radius-sm)]"
          />
          <div
            aria-label="Hue"
            onPointerDown={onHue}
            onPointerMove={onHue}
            style={{
              background:
                "linear-gradient(to right, hsl(0 100% 50%), hsl(60 100% 50%), hsl(120 100% 50%), hsl(180 100% 50%), hsl(240 100% 50%), hsl(300 100% 50%), hsl(0 100% 50%))",
            }}
            className="mb-2 h-3 w-full cursor-pointer rounded-[var(--app-radius-sm)]"
          />
          <label className="mb-2 flex items-center gap-2 text-app-fg-muted">
            Alpha
            <span className="relative flex h-3 min-w-0 flex-1 items-center">
              <span
                aria-hidden
                className="absolute inset-0 rounded-[var(--app-radius-sm)]"
                style={CHECKER}
              />
              <span
                aria-hidden
                className="absolute inset-0 rounded-[var(--app-radius-sm)]"
                style={{
                  background: `linear-gradient(to right, transparent, ${formatOklch(l, c, h, 1)})`,
                }}
              />
              <input
                type="range"
                aria-label="Alpha"
                min={0}
                max={1}
                step={0.01}
                value={alpha}
                onChange={(event) => {
                  const na = Number.parseFloat(event.target.value);
                  setAlpha(na);
                  commitSolid(l, c, h, na);
                }}
                // The track is the two layers above; only the thumb is the
                // input's own, and it matches the slider component's thumb.
                className="relative h-3 w-full cursor-pointer appearance-none bg-transparent outline-none [&::-moz-range-thumb]:size-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-app-accent [&::-moz-range-thumb]:bg-app-surface [&::-moz-range-thumb]:shadow-app-raised [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-app-accent [&::-webkit-slider-thumb]:bg-app-surface [&::-webkit-slider-thumb]:shadow-app-raised"
              />
            </span>
          </label>
          <button
            type="button"
            onClick={pickWithEyedropper}
            className="mb-1 flex h-7 w-full items-center justify-center gap-1.5 rounded-[var(--app-radius-md)] bg-app-surface-sunken text-app-fg hover:bg-app-surface-hover"
          >
            <IconColorPicker size={14} stroke={1.75} />
            Eyedropper
          </button>
          {dropError && <p className="text-app-danger-text">{dropError}</p>}
        </>
      ) : (
        <GradientEditor gradient={gradient} onChange={commitGradient} />
      )}
      {error && <p className="text-app-danger-text">{error}</p>}
    </>
  );
}

/** A swatch and the picker it opens. The popover portals out of the inspector,
 *  so the panel's own scroll container cannot clip it. */
function ColorPickerPopover({
  value,
  onCommit,
  trigger,
}: {
  value: string;
  onCommit: (next: string) => void;
  trigger: ReactElement;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={trigger} />
      <PopoverContent
        align="start"
        aria-label="Colour pickers: saturation and hue areas, alpha sliders."
        className="block w-56 p-2"
      >
        <ColorPickerFields value={value} onCommit={onCommit} onClose={() => setOpen(false)} />
      </PopoverContent>
    </Popover>
  );
}

/** A color token row: muted mono label, swatch (opens the picker), the value
 *  truncated in mono, and a copy button at the row's right edge. */
function ColorRow({
  theme,
  token,
  value,
  onCommit,
  label,
}: {
  theme: "light" | "dark";
  token: string;
  value: string;
  onCommit: (next: string) => void;
  label?: ReactNode;
}) {
  const [fieldError, setFieldError] = useState<string | null>(null);

  const copyValue = () => {
    navigator.clipboard.writeText(value).catch(() => {});
  };

  return (
    <>
      <PanelRow label={label ?? <span className="font-app-mono">{`--${token}`}</span>}>
        <div className="flex items-center gap-1.5">
          <ColorPickerPopover
            value={value}
            onCommit={onCommit}
            trigger={
              <button
                type="button"
                aria-label={`Open ${token} color picker`}
                style={isGradient(value) ? { background: value } : { backgroundColor: value }}
                className="h-5 w-5 shrink-0 rounded-[var(--app-radius-sm)] border border-app-line p-0"
              />
            }
          />
          <TokenField
            ariaLabel={`--${theme}-${token}`}
            value={value}
            compact
            truncate
            onCommit={(next) => {
              const problem = validateColour(next);
              setFieldError(problem);
              if (!problem) onCommit(next);
            }}
          />
          <IconButton label={`Copy --${token}`} onClick={copyValue}>
            <IconCopy size={13} stroke={1.75} />
          </IconButton>
        </div>
      </PanelRow>
      {fieldError && <p className="text-app-danger-text">{fieldError}</p>}
    </>
  );
}

export function ColorPanel() {
  const { system, update, setToken } = useSystem();
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [filter, setFilter] = useState("");
  const [addingCustom, setAddingCustom] = useState(false);
  const [name, setName] = useState("");
  const [source, setSource] = useState<"Solid color" | "Gradient">("Solid color");
  const [solid, setSolid] = useState("oklch(0.6 0.12 250)");
  const [gradient, setGradient] = useState<Gradient>(EMPTY_GRADIENT);
  const { resolvedTheme } = useTheme();

  const valueOf = (token: string) => system[theme][`--${token}`] ?? DEFAULTS[theme][token];

  const known = new Set<string>([...CORE_TOKENS, ...CHART_TOKENS, ...RESERVED_EXTRA_TOKENS]);
  const custom = Object.keys(system[theme])
    .map((token) => token.replace(/^--/, ""))
    .filter((token) => !known.has(token))
    .sort();

  const query = filter.trim().toLowerCase();
  const shown = [...CORE_TOKENS, ...CHART_TOKENS, ...custom].filter((token) =>
    token.includes(query),
  );

  const problem =
    validateTokenName(name) ??
    (source === "Gradient" ? validateGradient(gradient) : validateColour(solid));

  const baseSwatch = BASE_COLORS.find((entry) => entry.name === system.baseColor)?.light.primary;

  // "The canvas is dark, so edits write dark: variants" / "Editing the light
  // palette" / "Editing the dark canvas" — all moved to the Editing section's
  // info-icon hover instead of being printed on the panel.
  const editingHints: string[] = [];
  if (resolvedTheme === "dark") {
    editingHints.push(
      "The canvas is dark, so edits write dark: variants. Press D or the top bar's sun to edit the light mode.",
    );
  }
  editingHints.push(theme === "light" ? "Editing the light palette" : "Editing the dark palette");
  if (theme === "dark") {
    editingHints.push(
      "Editing the dark canvas: values here write dark: variants. Switch to light to edit the resting values.",
    );
  }
  const editingHint = editingHints.join(" ");

  return (
    <>
      <div className="px-[var(--app-section-pad-x)] pt-[var(--app-section-pad-y)]">
        <h2 className="font-[var(--app-weight-strong)] text-app-fg">Color</h2>
      </div>

      <PanelSection title="">
        <PanelRow label="Base color">
          <div className="flex items-center gap-1.5">
            <span
              aria-hidden
              className="size-3.5 rounded-[var(--app-radius-sm)] border border-app-line"
              style={{ background: baseSwatch ?? "transparent" }}
            />
            <select
              aria-label="Base color"
              value={system.baseColor}
              onChange={(event) => update({ baseColor: event.target.value })}
              className="h-7 rounded-[var(--app-radius-md)] bg-app-surface-sunken px-1.5 text-app-fg outline-none"
            >
              {BASE_COLORS.map((entry) => (
                <option key={entry.name} value={entry.name}>
                  {entry.title}
                </option>
              ))}
            </select>
          </div>
        </PanelRow>
      </PanelSection>

      <PanelSection
        title="Editing"
        action={<InfoHint text={editingHint} />}
      >
        <div role="radiogroup" aria-label="Theme" className="flex gap-1.5">
          {(["light", "dark"] as const).map((option) => {
            const active = theme === option;
            const Icon = option === "light" ? IconSun : IconMoon;
            return (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setTheme(option)}
                className={`flex h-7 flex-1 items-center justify-center gap-1.5 rounded-[var(--app-radius-md)] border capitalize ${
                  active
                    ? "border-app-line-strong bg-app-surface"
                    : "border-transparent bg-app-surface-sunken hover:bg-app-surface-hover"
                }`}
              >
                <Icon size={14} stroke={1.75} />
                {option}
              </button>
            );
          })}
        </div>
      </PanelSection>

      <CollapsibleSectionWithAction
        title="Custom"
        hint="Colours you commit show up here"
        action={
          <IconButton
            label={addingCustom ? "Close add custom colour" : "Add custom colour"}
            active={addingCustom}
            onClick={() => setAddingCustom((open) => !open)}
          >
            <IconPlus size={14} stroke={1.75} />
          </IconButton>
        }
      >
        {custom.length === 0 && !addingCustom ? (
          <div className="flex flex-col items-start gap-1 rounded-[var(--app-radius-md)] border border-dashed border-app-line p-3">
            <span className="text-app-fg">No custom tokens yet</span>
            <span className="text-app-fg-muted">
              Add one to expose a brand colour to every component.
            </span>
          </div>
        ) : (
          custom.map((token) => (
            <ColorRow
              key={token}
              theme={theme}
              token={token}
              value={valueOf(token)}
              onCommit={(next) => setToken(theme, `--${token}`, next)}
            />
          ))
        )}

        {addingCustom && (
          <>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              aria-label="Token name"
              placeholder="brand-ink"
              className="h-7 w-full rounded-[var(--app-radius-md)] bg-app-surface-sunken px-2 font-app-mono text-app-fg outline-none placeholder:text-app-fg-subtle"
            />
            <PanelRow label="Colour source">
              <select
                aria-label="Colour source"
                value={source}
                onChange={(event) => setSource(event.target.value as typeof source)}
                className="h-7 w-[140px] rounded-[var(--app-radius-md)] bg-app-surface-sunken px-1.5 text-app-fg outline-none"
              >
                <option value="Solid color">Solid color</option>
                <option value="Gradient">Gradient</option>
              </select>
            </PanelRow>

            {source === "Solid color" ? (
              <PanelRow label="Base color preview">
                <div className="flex items-center gap-2">
                  <ColorPickerPopover
                    value={solid}
                    onCommit={setSolid}
                    trigger={
                      <button
                        type="button"
                        aria-label="Open base color picker"
                        style={{ background: solid }}
                        className="size-5 shrink-0 rounded-[var(--app-radius-sm)] border border-app-line p-0"
                      />
                    }
                  />
                  <TokenField ariaLabel="Custom colour" value={solid} onCommit={setSolid} />
                </div>
              </PanelRow>
            ) : (
              <GradientEditor gradient={gradient} onChange={setGradient} />
            )}

            <button
              type="button"
              onClick={() => {
                if (problem) return;
                const value = source === "Gradient" ? gradientCss(gradient) : solid.trim();
                setToken("light", `--${name.trim()}`, value);
                setToken("dark", `--${name.trim()}`, value);
                setName("");
                setAddingCustom(false);
              }}
              className="h-7 rounded-[var(--app-radius-md)] bg-app-accent text-app-accent-contrast disabled:opacity-40"
              disabled={Boolean(problem)}
            >
              Set 1 colour in light and dark
            </button>
            {problem && <p className="text-app-danger-text">{problem}</p>}
            <p className="text-app-fg-subtle">Variables first, raw values still work</p>
          </>
        )}
      </CollapsibleSectionWithAction>

      <PanelSection title="">
        <input
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          aria-label="Pick a token"
          placeholder="Pick a token"
          className="h-7 w-full rounded-[var(--app-radius-md)] bg-app-surface-sunken px-2 text-app-fg outline-none placeholder:text-app-fg-subtle"
        />
        {shown.length === 0 && (
          <p className="text-app-fg-subtle">{`No token matches “${filter}”`}</p>
        )}
      </PanelSection>

      {GROUPS.map((group) => {
        const tokens = group.tokens.filter((token) => token.includes(query));
        if (tokens.length === 0) return null;
        return (
          <CollapsibleSection key={group.title} title={group.title} hint={group.hint}>
            {tokens.map((token) => (
              <ColorRow
                key={token}
                theme={theme}
                token={token}
                value={valueOf(token)}
                onCommit={(next) => setToken(theme, `--${token}`, next)}
              />
            ))}
          </CollapsibleSection>
        );
      })}

      <CollapsibleSection title="Charts" hint="The five-series palette charts cycle through.">
        {CHART_TOKENS.map((token) => (
          <ColorRow
            key={token}
            theme={theme}
            token={token}
            value={valueOf(token)}
            onCommit={(next) => setToken(theme, `--${token}`, next)}
          />
        ))}
      </CollapsibleSection>
    </>
  );
}
