import { RADIUS_STEPS, type SystemState } from "./system-store";

/**
 * Serializes the edited system as a shadcn registry item. Mirrors the shape the
 * CLI installs: cssVars per theme plus the derived theme values.
 */
export function buildRegistry(system: SystemState) {
  const theme: Record<string, string> = {
    radius: `${system.radius}rem`,
    spacing: `${system.spacing}rem`,
    "tracking-normal": `${system.tracking}em`,
  };
  for (const { token, factor } of RADIUS_STEPS) {
    theme[token.replace("--", "")] = `${+(system.radius * factor).toFixed(3)}rem`;
  }

  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: system.slug,
    type: "registry:style",
    title: system.name,
    description: `${system.style} · ${system.baseColor} · ${system.icons}`,
    cssVars: {
      theme,
      light: system.light,
      dark: system.dark,
    },
    // Utility overrides per marker class, the way the editor records them.
    ...(Object.keys(system.markers).length > 0
      ? { utilities: system.markers }
      : {}),
  };
}

export const registryJson = (system: SystemState) =>
  JSON.stringify(buildRegistry(system), null, 2);

export const installCommand = (system: SystemState) =>
  `pnpm dlx shadcn@latest add https://manager.local/r/${system.slug}.json`;
