/** The class algebra behind the inspector's axes: each axis owns a family of
 *  Tailwind prefixes, reads its current value out of a layer's classes, and
 *  rewrites only its own family. */

/** Only .test is needed, so an axis can exclude classes that share its prefix. */
export type Match = { test: (value: string) => boolean };

const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function prefixPattern(prefixes: string[], keep: string[] = []): Match {
  const family = new RegExp(`^-?(${prefixes.map(escape).join("|")})(-.+)?$`);
  if (keep.length === 0) return family;
  const kept = new RegExp(`^-?(${keep.map(escape).join("|")})(-.+)?$`);
  return { test: (value) => family.test(value) && !kept.test(value) };
}

export const exactPattern = (classes: string[]): Match =>
  new RegExp(`^(${classes.map(escape).join("|")})$`);

/** Reads a prefixed value, keeping Tailwind's leading minus for negative steps. */
export function valueOf(classes: string[], prefix: string): string {
  const pattern = new RegExp(`^(-)?${escape(prefix)}-(.+)$`);
  for (const name of classes) {
    const match = pattern.exec(name);
    if (match) return `${match[1] ?? ""}${match[2]}`;
  }
  return "";
}

/** "-4" has to come out as -m-4, which is where Tailwind puts the minus. */
/** Like valueOf, ignoring the classes another axis owns in the same family. */
export function valueOfExcept(classes: string[], prefix: string, owned: string[]): string {
  const skip = new Set(owned);
  return valueOf(
    classes.filter((name) => !skip.has(name)),
    prefix,
  );
}

/** A value that is a number or a bare scale step belongs to a width or size
 *  axis; anything else sharing the prefix is the colour. */
export const isScaleValue = (value: string) =>
  /^-?(\d+(\.\d+)?|px|auto|full|none|screen|min|max|fit)$/.test(value);

/** The colour sharing a prefix with a width axis: border-destructive, not
 *  border-2. */
export function colourOf(classes: string[], prefix: string, owned: string[] = []): string {
  const skip = new Set(owned);
  for (const name of classes) {
    if (skip.has(name)) continue;
    const match = new RegExp(`^${escape(prefix)}-(.+)$`).exec(name);
    if (match && !isScaleValue(match[1])) return match[1];
  }
  return "";
}

/** Clears only the colour of a prefix family, leaving its numbers alone. */
export function colourPattern(prefix: string, owned: string[] = []): Match {
  const skip = new Set(owned);
  const family = new RegExp(`^${escape(prefix)}-(.+)$`);
  return {
    test: (value) => {
      if (skip.has(value)) return false;
      const match = family.exec(value);
      return Boolean(match && !isScaleValue(match[1]));
    },
  };
}

export const prefixed = (prefix: string, value: string) =>
  value.startsWith("-") ? `-${prefix}-${value.slice(1)}` : `${prefix}-${value}`;

export const replace = (classes: string[], clear: Match, add: string[]) => [
  ...classes.filter((name) => !clear.test(name)),
  ...add,
];
