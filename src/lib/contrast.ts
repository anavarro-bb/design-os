/** WCAG contrast for the system's own colours. The reference reads every
 *  text-on-surface pair against WCAG at the size body copy is set in, and
 *  prints the ratio with its rating ("19.79 · AAA"). */

export type Rating = "AAA" | "AA" | "AA large" | "Fail";

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** oklch(L C H [/ A]) -> linear sRGB, via OKLab's own matrices. */
function oklchToLinearRgb(value: string): [number, number, number] | null {
  const match = /^oklch\(\s*([\d.]+)%?\s+([\d.]+)\s+([\d.]+)/.exec(value.trim());
  if (!match) return null;
  const lightness = value.includes("%") ? Number(match[1]) / 100 : Number(match[1]);
  const chroma = Number(match[2]);
  const hue = (Number(match[3]) * Math.PI) / 180;

  const a = chroma * Math.cos(hue);
  const b = chroma * Math.sin(hue);

  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;

  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

/** WCAG relative luminance, from linear sRGB. */
function luminance(rgb: [number, number, number]): number {
  const [r, g, b] = rgb.map(clamp01);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** The contrast ratio of two oklch colours, or null if either will not parse. */
export function contrastRatio(foreground: string, background: string): number | null {
  const first = oklchToLinearRgb(foreground);
  const second = oklchToLinearRgb(background);
  if (!first || !second) return null;
  const a = luminance(first);
  const b = luminance(second);
  const lighter = Math.max(a, b);
  const darker = Math.min(a, b);
  return +((lighter + 0.05) / (darker + 0.05)).toFixed(2);
}

/** WCAG 2.2 thresholds at body-copy size. */
export function rate(ratio: number): Rating {
  if (ratio >= 7) return "AAA";
  if (ratio >= 4.5) return "AA";
  if (ratio >= 3) return "AA large";
  return "Fail";
}

/** "19.79 · AAA" — the reference's own format. */
export function contrastLabel(foreground: string, background: string): string | null {
  const ratio = contrastRatio(foreground, background);
  if (ratio === null) return null;
  return `${ratio.toFixed(2)} · ${rate(ratio)}`;
}
