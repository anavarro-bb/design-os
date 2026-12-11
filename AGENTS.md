<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Using this design system

This repo is a design-system manager (shadcn/ui based). Any agent building UI
against the system it manages should read this section first.

### Where the system lives

- `GET /registry.json` — the full shadcn registry manifest: one `registry:theme`
  item carrying the token values (`cssVars.theme`, `cssVars.light`,
  `cssVars.dark`), plus one `registry:ui` item per component.
- `GET /llms.txt` — the same system as a plain-text brief: tokens, the derived
  radius scale, typography, and the rules below, for an agent that cannot
  parse the registry JSON directly.
- Both routes serve the manager's `DEFAULT_SYSTEM` only (see
  `src/lib/system-store.ts`). The system a person is actively editing in the
  UI lives in that browser's `localStorage` — there is no server-side store,
  so an edited-but-unpublished system has no URL of its own yet.
- `GET /registry/<token>` — the registry manifest for an edited-but-unpublished
  system: the same shape as `/registry.json`, built by the same
  `buildAgentRegistry`/`agentRegistryJson` in `src/lib/agent-export.ts`, but for
  whichever `SystemState` the `<token>` decodes to (see `src/lib/system-token.ts`
  — `encode`/`decode`, a base64url JSON diff against `DEFAULT_SYSTEM`). The
  Get code dialog offers this URL's install command alongside the static one,
  and a share link (`/s/<token>`) uses the same token to render the shared
  system itself, so either URL installs or shows exactly what was edited, not
  the default. A token that fails to decode gets a 404, not a crash.
- `GET /lint.json` — the lint policy as data: every rule this system ships,
  its category, its default severity and whether it is locked. Check your own
  output against these before you write them; a rule at `block` is one an
  agent must fix, not warn about.
- `GET /usage/<component>` — that component's canonical usage, as the source
  of the demo this app renders for it (for example `/usage/dialog`). Read it
  instead of guessing the component's props or its slot structure.
- Each `registry:ui` item in `registry.json` carries a `meta` block: `base`
  (the utilities the component always has), `axes` (what each variant and size
  adds on top, in the order the component declares them), `utilities` (the
  total across every axis — 99 for button), `states` (the state attributes it
  responds to, such as `focus-visible`, `aria-invalid`, `disabled`) and
  `usage` (the path above). That is enough to compose a variant correctly
  without reading the component's source.
- Install everything in one command:
  `pnpm dlx shadcn@latest add https://manager.local/registry.json`

### Components

62 components, named exactly as the shadcn registry names them (see
`src/lib/nav.ts`'s `COMPONENTS` list): accordion, alert, alert-dialog,
aspect-ratio, attachment, avatar, badge, breadcrumb, bubble, button,
button-group, calendar, card, carousel, chart, checkbox, code-block,
collapsible, combobox, command, context-menu, dialog, drawer, dropdown-menu,
empty, field, hover-card, input, input-group, input-otp, item, kbd, label,
marker, menubar, message, message-scroller, native-select, navigation-menu,
pagination, popover, progress, questionnaire, radio-group, resizable,
scroll-area, select, separator, sheet, sidebar, skeleton, slider, spinner,
switch, table, tabs, textarea, toast, toggle, toggle-group, tooltip, trace.

Import each component from its registry path exactly as `shadcn add` installs
it — do not hand-roll a component the registry already ships.

### Token rules (non-negotiable)

- **Colours come from tokens, never raw values.** Use the CSS custom
  properties the registry's `cssVars` ships (light and dark), not hardcoded
  hex/oklch. A colour that isn't a token is a bug.
- **Sizes and spacing come from the scale, not arbitrary pixels.** Spacing is
  a multiple of `--spacing`; radii are one of the `--radius-*` steps, each
  derived from the single base `--radius` (`sm` ×0.6, `md` ×0.8, `lg` ×1,
  `xl` ×1.4, `2xl` ×1.8, `3xl` ×2.2, `4xl` ×2.6 — see `RADIUS_STEPS` in
  `src/lib/system-store.ts`).
- **Typography, shadow and tracking are system-level, not per-component.**
  Read `--font-sans` / `--font-heading` / `--font-mono`, `--tracking-normal`,
  and the `--shadow-*` set from the theme instead of styling text or
  elevation by hand.
- A system's edits only override the tokens it touched; everything else still
  follows its base style. Don't assume every token is overridden — check
  `cssVars.light` / `cssVars.dark` for what's actually present before
  guessing a default.
