import { IconLock } from "@tabler/icons-react";
import { SystemPreview } from "@/components/preview/system-preview";
// system-store.ts is a "use client" module (its exports become opaque client
// references to a server component); system-defaults.ts is the server-safe
// source these are really defined in, built for exactly this reason.
import { RADIUS_STEPS, systemVars, type SystemState } from "@/lib/system-defaults";

const HIDDEN = [
  "Default components are not shown in this shared link.",
  "Custom components are not shown in this shared link.",
  "ProBlocks are not shown in this shared link.",
];

const declarations = (vars: Record<string, string>) =>
  Object.entries(vars)
    .map(([token, value]) => `${token}:${value};`)
    .join("");

/** The shared system's tokens as scoped CSS, the same way system-style.tsx
 *  scopes the editor's own system — but built from the decoded system
 *  instead of the viewer's local workspace, since this page renders the
 *  system the link carries, not whatever the viewer happens to have open. */
function SharedSystemStyle({ system }: { system: SystemState }) {
  const light = declarations(systemVars(system, "light"));
  const dark = declarations(systemVars(system, "dark"));
  return (
    <style
      // The rules are generated from the decoded system's own values, not
      // raw user input: a malformed token never reaches this component.
      dangerouslySetInnerHTML={{
        __html:
          `.preview{${light}}.preview-dark,.shell-dark .preview:not(.preview-light){${dark}}` +
          `:where(.preview){font-weight:var(--font-weight-base);line-height:var(--line-height-base);}` +
          `.preview svg.lucide,.preview svg.tabler-icon{width:var(--icon-size);height:var(--icon-size);stroke-width:var(--icon-stroke-width);opacity:var(--icon-opacity);color:var(--icon-color);}`,
      }}
    />
  );
}

/** The read-only view behind a share link. The token carries the system
 *  itself — there is no server to look it up on — so `system` is either
 *  the one the link encodes, or null when the token failed to decode. */
export function SharedSystemView({
  token,
  system,
}: {
  token: string;
  system: SystemState | null;
}) {
  if (!system) {
    return (
      <div className="shell grid min-h-dvh place-items-center bg-app-canvas">
        <div className="grid max-w-sm gap-1 text-center">
          <p className="font-[var(--app-weight-strong)] text-app-fg">Could not load sharing</p>
          <p className="text-app-fg-muted">
            The share may have been reset or disabled. Reload and try again.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="shell min-h-dvh bg-app-canvas">
      <SharedSystemStyle system={system} />

      <header className="flex h-[var(--app-tabs-h)] items-center justify-between border-b border-app-line bg-app-surface px-[var(--app-section-pad-x)]">
        <div className="flex items-center gap-2">
          <span className="grid size-[18px] place-items-center rounded-[var(--app-radius-sm)] bg-app-accent text-[9px] font-[var(--app-weight-strong)] text-app-accent-contrast">
            DS
          </span>
          <span className="font-[var(--app-weight-strong)] text-app-fg">{system.name}</span>
          <span className="text-app-fg-subtle">
            {system.style} · {system.baseColor} · {system.icons}
          </span>
        </div>
        <span className="flex items-center gap-1 rounded-[var(--app-radius-chip)] bg-app-surface-sunken px-2 py-0.5 text-app-fg-muted">
          <IconLock size={12} stroke={1.75} />
          Read only
        </span>
      </header>

      <main className="mx-auto flex max-w-[var(--app-page-w-table)] flex-col gap-6 px-[var(--app-section-pad-x)] py-6">
        <p className="text-app-fg-muted">
          A share link shows this design system, live and as you last saved it, to anyone who has
          the link. The link itself carries the system &mdash; its tokens, radius, spacing,
          typography, shadow and icon settings &mdash; so there is nothing to look up: anyone who
          opens it sees exactly this.
        </p>

        <section className="rounded-[var(--app-radius-popup)] border border-app-line bg-app-surface p-6">
          <div className="preview">
            <SystemPreview />
          </div>
        </section>

        <section className="rounded-[var(--app-radius-lg)] border border-app-line bg-app-surface">
          <h2 className="border-b border-app-line px-4 py-2 font-[var(--app-weight-strong)] text-app-fg">
            Tokens
          </h2>
          <ul className="divide-y divide-app-line-subtle">
            {RADIUS_STEPS.map(({ token: radiusToken, factor }) => (
              <li key={radiusToken} className="flex justify-between px-4 py-1.5 font-app-mono">
                <span className="text-app-fg">{radiusToken}</span>
                <span className="text-app-fg-subtle">
                  {+(system.radius * factor).toFixed(3)}rem
                </span>
              </li>
            ))}
          </ul>
        </section>

        <ul className="grid gap-[var(--app-row-gap)]">
          {HIDDEN.map((line) => (
            <li key={line} className="text-app-fg-subtle">
              {line}
            </li>
          ))}
        </ul>

        <p className="font-app-mono text-app-fg-subtle">/s/{token}</p>
      </main>
    </div>
  );
}
