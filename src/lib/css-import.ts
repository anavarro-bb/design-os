/**
 * Reads a project's globals.css the way the reference describes it: pull the
 * theme out, then show a review before anything is created.
 */

export type CssReview = {
  light: Record<string, string>;
  dark: Record<string, string>;
  radius?: number;
  spacing?: number;
  tracking?: number;
  /** Declarations that are not theme tokens, kept so the review can say so. */
  ignored: number;
};

const COLOR_TOKENS = new Set([
  "background", "foreground", "card", "card-foreground", "popover",
  "popover-foreground", "primary", "primary-foreground", "secondary",
  "secondary-foreground", "muted", "muted-foreground", "accent",
  "accent-foreground", "destructive", "destructive-foreground", "border",
  "input", "ring", "chart-1", "chart-2", "chart-3", "chart-4", "chart-5",
  "sidebar", "sidebar-foreground", "sidebar-primary",
  "sidebar-primary-foreground", "sidebar-accent", "sidebar-accent-foreground",
  "sidebar-border", "sidebar-ring",
]);

/** Returns the declarations of the first rule whose selector matches. */
function blockFor(css: string, selector: string) {
  const pattern = new RegExp(
    `(^|[}\\s])${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\{([^}]*)\\}`,
    "m",
  );
  return pattern.exec(css)?.[2] ?? "";
}

function declarations(block: string) {
  const out: Record<string, string> = {};
  for (const line of block.split(";")) {
    const index = line.indexOf(":");
    if (index === -1) continue;
    const name = line.slice(0, index).trim();
    const value = line.slice(index + 1).trim();
    if (name.startsWith("--") && value) out[name] = value;
  }
  return out;
}

const rem = (value?: string) => {
  if (!value) return undefined;
  const parsed = Number.parseFloat(value);
  if (!Number.isFinite(parsed)) return undefined;
  return value.includes("px") ? +(parsed / 16).toFixed(4) : parsed;
};

export function reviewCss(css: string): CssReview {
  const root = { ...declarations(blockFor(css, ":root")), ...declarations(blockFor(css, "@theme")) };
  const dark = declarations(blockFor(css, ".dark"));

  const keep = (source: Record<string, string>) => {
    const out: Record<string, string> = {};
    let ignored = 0;
    for (const [name, value] of Object.entries(source)) {
      if (COLOR_TOKENS.has(name.replace(/^--/, ""))) out[name] = value;
      else ignored += 1;
    }
    return { out, ignored };
  };

  const light = keep(root);
  const darkKept = keep(dark);

  return {
    light: light.out,
    dark: darkKept.out,
    radius: rem(root["--radius"]),
    spacing: rem(root["--spacing"]),
    tracking: root["--tracking-normal"] ? Number.parseFloat(root["--tracking-normal"]) : undefined,
    ignored: light.ignored + darkKept.ignored,
  };
}

export const reviewIsEmpty = (review: CssReview) =>
  Object.keys(review.light).length === 0 &&
  Object.keys(review.dark).length === 0 &&
  review.radius === undefined;
