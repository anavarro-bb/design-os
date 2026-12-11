/** The system's shape, its defaults and the CSS variables it emits. Kept out of
 *  system-store.ts because that is a client module and server routes
 *  (/registry.json, /llms.txt) need these values at build time. */

import { isInstalled } from "./fonts-manifest";
import { accent as accentTheme, baseColor as baseColorTheme } from "./themes-manifest";

/** Radius steps derive from one base value, exactly as the shadcn theme does. */
export const RADIUS_STEPS = [
  { token: "--radius-sm", factor: 0.6 },
  { token: "--radius-md", factor: 0.8 },
  { token: "--radius-lg", factor: 1 },
  { token: "--radius-xl", factor: 1.4 },
  { token: "--radius-2xl", factor: 1.8 },
  { token: "--radius-3xl", factor: 2.2 },
  { token: "--radius-4xl", factor: 2.6 },
] as const;

export const RADIUS_PRESETS = [0, 0.3, 0.625, 1] as const;

/**
 * Named control sizes as factors of the base control height, matching the
 * Button component's static h-7/h-8/h-9 Tailwind sizes (sm/default/lg): at the
 * default 2.25rem these come out as 28 / 32 / 36px, which is exactly what
 * those classes measure, so the emitted tokens change nothing until the field
 * is edited.
 * shortcut: fixed factors, not live-linked to those Tailwind classes — upgrade
 * if the design system starts driving control sizes from this token directly.
 */
export const CONTROL_STEPS = [
  { token: "control-h-sm", factor: 7 / 9 },
  { token: "control-h", factor: 8 / 9 },
  { token: "control-h-lg", factor: 1 },
] as const;

export type SystemState = {
  id: string;
  name: string;
  slug: string;
  /** Set only on a system imported from a ui.shadcn.com/create preset code:
   *  "The code this system was imported from. Kept for provenance." */
  presetCode?: string;
  style: string;
  baseColor: string;
  accent: string;
  icons: string;
  bodyFont: string;
  radius: number;
  /** Typography */
  headingFont: string;
  monoFont: string;
  tracking: number;
  /** The system's base weight and line height, which components may override. */
  fontWeight: number;
  lineHeight: number;
  /** Spacing scale base, in rem (Tailwind's --spacing). */
  spacing: number;
  /** Shadow seed */
  shadowColor: string;
  shadowOpacity: number;
  shadowBlur: number;
  shadowSpread: number;
  shadowOffsetX: number;
  shadowOffsetY: number;
  /** Icons: the reference tunes size, stroke, colour and opacity per system. */
  iconSize: number;
  iconStroke: number;
  iconOpacity: number;
  iconColor: string;
  /** Phosphor's weight is one choice for the whole system. */
  phosphorWeight: string;
  /** Control sizing */
  controlHeight: number;
  /** Utility overrides per component marker class, e.g. cn-button-variant-default. */
  markers: Record<string, string[]>;
  /** Token overrides, keyed by theme then custom property. */
  light: Record<string, string>;
  dark: Record<string, string>;
};

export const DEFAULT_SYSTEM: SystemState = {
  id: "acme",
  name: "Acme",
  slug: "acme",
  style: "Nova",
  baseColor: "neutral",
  accent: "none",
  icons: "lucide",
  bodyFont: "inter",
  radius: 0.625,
  headingFont: "inter",
  monoFont: "jetbrains-mono",
  tracking: 0,
  fontWeight: 400,
  lineHeight: 1.5,
  spacing: 0.25,
  shadowColor: "oklch(0 0 0)",
  shadowOpacity: 0.1,
  shadowBlur: 3,
  shadowSpread: 0,
  shadowOffsetX: 0,
  shadowOffsetY: 1,
  iconSize: 20,
  iconStroke: 1.5,
  iconOpacity: 1,
  iconColor: "currentColor",
  phosphorWeight: "regular",
  controlHeight: 2.25,
  markers: {},
  light: {},
  dark: {},
};

/** Inline custom properties the preview scope applies on top of its defaults. */
export function systemVars(system: SystemState, theme: "light" | "dark") {
  const vars: Record<string, string> = {};

  // The base colour and accent come from the reference's own registry:theme
  // entries; the system's own overrides are applied on top of them.
  const base = baseColorTheme(system.baseColor);
  for (const [token, value] of Object.entries(base[theme])) vars[`--${token}`] = value;
  const chosenAccent = accentTheme(system.accent);
  if (chosenAccent) {
    for (const [token, value] of Object.entries(chosenAccent[theme])) vars[`--${token}`] = value;
  }

  // Fonts resolve to the loaded next/font variables; families the clone does
  // not load are listed in the manifest but left to the fallback stack.
  const family = (slug: string, fallback: string) =>
    isInstalled(slug) ? `var(--font-${slug}), ${fallback}` : fallback;

  Object.assign(vars, {
    "--font-sans": family(system.bodyFont, "ui-sans-serif, system-ui, sans-serif"),
    "--font-heading": family(system.headingFont, "ui-sans-serif, system-ui, sans-serif"),
    "--font-mono": family(system.monoFont, "ui-monospace, monospace"),
    "--radius": `${system.radius}rem`,
    "--spacing": `${system.spacing}rem`,
    "--tracking-normal": `${system.tracking}em`,
    "--font-weight-base": String(system.fontWeight),
    "--line-height-base": String(system.lineHeight),
    "--shadow-color": system.shadowColor,
    "--shadow-opacity": String(system.shadowOpacity),
    "--shadow-blur": `${system.shadowBlur}px`,
    "--shadow-spread": `${system.shadowSpread}px`,
    "--shadow-offset-x": `${system.shadowOffsetX}px`,
    "--shadow-offset-y": `${system.shadowOffsetY}px`,
    "--icon-size": `${system.iconSize}px`,
    "--icon-stroke-width": String(system.iconStroke),
    "--icon-opacity": String(system.iconOpacity),
    "--icon-color": system.iconColor || "currentColor",
  });

  // The control scale, which the preview's controls take their height from
  // (see system-style.tsx). Emitted here so /registry.json and /llms.txt carry
  // it too, instead of the panel being the only thing that can see it.
  for (const { token, factor } of CONTROL_STEPS) {
    vars[`--${token}`] = `${+(system.controlHeight * factor).toFixed(3)}rem`;
  }

  for (const [token, value] of Object.entries(system[theme])) vars[token] = value;
  return vars;
}

export const radiusPx = (rem: number) => Math.round(rem * 16);
