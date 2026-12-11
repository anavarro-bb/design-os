import { DEFAULT_SYSTEM, type SystemState } from "./system-defaults";

/**
 * A share link has no server behind it, so the token itself must carry the
 * system: base64url of a JSON diff against DEFAULT_SYSTEM. Fields a person
 * never touched are dropped before encoding and merged back in on decode,
 * which is what keeps a default (or near-default) system's token short.
 *
 * btoa/atob are global in both Node (route handlers) and the browser (the
 * share dialog, the shared view), so this stays dependency-free and behaves
 * identically on both sides.
 */

function toBase64Url(input: string): string {
  const binary = encodeURIComponent(input).replace(/%([0-9A-F]{2})/g, (_, hex: string) =>
    String.fromCharCode(parseInt(hex, 16)),
  );
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(input: string): string {
  const base64 = input.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64 + "=".repeat((4 - (base64.length % 4)) % 4));
  return decodeURIComponent(
    binary
      .split("")
      .map((char) => "%" + char.charCodeAt(0).toString(16).padStart(2, "0"))
      .join(""),
  );
}

/** Encodes a system as a compact, URL-safe token carrying the full state. */
export function encode(system: SystemState): string {
  const diff: Partial<SystemState> = {};
  for (const key of Object.keys(system) as (keyof SystemState)[]) {
    if (JSON.stringify(system[key]) !== JSON.stringify(DEFAULT_SYSTEM[key])) {
      // SystemState's fields are each independently JSON-safe; the cast just
      // restates that per-key copy as a typed assignment.
      diff[key] = system[key] as never;
    }
  }
  return toBase64Url(JSON.stringify(diff));
}

/** Decodes a token back into a full SystemState, or null for a token that is
 *  missing, malformed, or not shaped like a system diff. Never throws: a
 *  token in a URL is user input, so a bad one fails politely instead of
 *  crashing the share view. */
export function decode(token: string): SystemState | null {
  if (!token) return null;
  try {
    const parsed: unknown = JSON.parse(fromBase64Url(token));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    return { ...DEFAULT_SYSTEM, ...(parsed as Partial<SystemState>) };
  } catch {
    return null;
  }
}
