/** Colour values as the reference accepts them: a canonical oklch string, or a
 *  gradient built from Tailwind's from / via / to stops. The messages are the
 *  reference's own. */

export type ColourSource = "Solid color" | "Gradient";
export type GradientType = "linear" | "radial" | "conic";

export type Gradient = {
  type: GradientType;
  /** Degrees, linear and conic only. */
  angle: number;
  /** "Tailwind's from, via and to take three stops" */
  stops: [string, string, string];
};

const OKLCH = /^oklch\(\s*[\d.]+%?\s+[\d.]+\s+[\d.]+(?:\s*\/\s*[\d.]+%?)?\s*\)$/;

export function validateColour(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "Colour is empty.";
  if (!OKLCH.test(trimmed)) return "Expected a canonical oklch(...) string";
  const lightness = Number.parseFloat(trimmed.slice(6));
  if (!Number.isFinite(lightness)) return "Expected a canonical oklch(...) string";
  const chroma = Number.parseFloat(trimmed.split(/\s+/)[1] ?? "");
  // Anything past this chroma leaves the sRGB gamut at most hues.
  if (Number.isFinite(chroma) && chroma > 0.37) return `Outside sRGB: ${trimmed}`;
  return null;
}

export function validateOpacity(value: string): string | null {
  const parsed = Number.parseFloat(value);
  if (!Number.isFinite(parsed) || parsed < 0 || parsed > 1)
    return "Opacity must be between 0 and 1.";
  return null;
}

export function validateGradient(gradient: Gradient): string | null {
  if (gradient.type !== "radial" && (gradient.angle < 0 || gradient.angle > 360))
    return "The angle must be between 0 and 360 degrees.";
  const stops = gradient.stops.filter((stop) => stop.trim());
  if (stops.length < 3) return "Tailwind's from, via and to take three stops";
  for (const stop of stops) {
    const problem = validateColour(stop);
    if (problem) return problem;
  }
  return null;
}

/** The CSS a gradient commits as the token's value. */
export function gradientCss(gradient: Gradient): string {
  const stops = gradient.stops.join(", ");
  if (gradient.type === "radial") return `radial-gradient(${stops})`;
  if (gradient.type === "conic") return `conic-gradient(from ${gradient.angle}deg, ${stops})`;
  return `linear-gradient(${gradient.angle}deg, ${stops})`;
}

/** "Flip stops" reverses from and to, leaving via where it is. */
export const flipStops = (gradient: Gradient): Gradient => ({
  ...gradient,
  stops: [gradient.stops[2], gradient.stops[1], gradient.stops[0]],
});

export const isGradient = (value: string) => value.includes("-gradient(");

/** A token name: "Use lowercase letters, numbers and dashes, up to 40, starting
 *  and ending with a letter or number." */
export function validateTokenName(name: string): string | null {
  const trimmed = name.trim();
  if (!trimmed) return "Token name is required.";
  if (trimmed.length > 48) return "Token name must be at most 48 characters.";
  if (!/^[a-z0-9](?:[a-z0-9-]{0,38}[a-z0-9])?$/.test(trimmed))
    return "Use lowercase letters, numbers and dashes, up to 40, starting and ending with a letter or number.";
  return null;
}
