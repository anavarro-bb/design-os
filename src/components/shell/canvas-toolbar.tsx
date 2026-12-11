"use client";

import {
  IconChevronDown, IconDeviceDesktop, IconDeviceMobile, IconDeviceTablet,
} from "@tabler/icons-react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { COMPONENTS, SYSTEM_PAGES, titleize } from "@/lib/nav";
import { ZOOM_PRESETS, useCanvasView, type CanvasView, type Viewport } from "@/lib/canvas-view";
import { PROBLOCK_BLOCK_COUNTS } from "@/lib/problocks-manifest";
import { RULE_COUNTS } from "@/lib/component-rules-manifest";
import { useSystem } from "@/lib/system-store";
import { useRadioNav } from "@/lib/radio-nav";

const VIEWPORTS: { id: Viewport; label: string; Icon: typeof IconDeviceDesktop }[] = [
  { id: "desktop", label: "Desktop", Icon: IconDeviceDesktop },
  { id: "tablet", label: "Tablet", Icon: IconDeviceTablet },
  { id: "mobile", label: "Mobile", Icon: IconDeviceMobile },
];

const CANVAS_VIEWS = ["Docs", "Preview"] as const;
const VIEWPORT_IDS = VIEWPORTS.map((entry) => entry.id);

const CANVAS_COLORS = [
  { id: "canvas", label: "Canvas", swatch: "bg-app-canvas" },
  { id: "surface", label: "Surface", swatch: "bg-app-surface" },
  { id: "sunken", label: "Sunken", swatch: "bg-app-surface-sunken" },
  { id: "checker", label: "Checkerboard", swatch: "bg-app-checker-b" },
] as const;

/** Token-documentation pages show a Docs/Preview switch, as the reference does.
 *  /style and /overview do not: their canvas is always the live dashboard demo. */
const TOKEN_PAGES = [
  "/color", "/typography", "/radius", "/shadow", "/spacing", "/controls",
  "/icons", "/brand",
];

/** Labels for the same underlying Docs/Preview state, per the page family. */
const TOKEN_VIEW_LABELS: Record<CanvasView, string> = { Docs: "Docs", Preview: "Preview" };
const COMPONENT_VIEW_LABELS: Record<CanvasView, string> = { Docs: "Demo", Preview: "Matrix" };

/** ProBlock categories show "N blocks" instead of the system summary. */
function pageMeta(pathname: string) {
  const parts = pathname.split("/");
  if (parts[1] === "brand" && parts[2] === "problocks" && parts[4]) {
    const count = PROBLOCK_BLOCK_COUNTS[`${parts[3]}/${parts[4]}`] ?? 0;
    return `${count} ${count === 1 ? "block" : "blocks"}`;
  }
  return null;
}

function pageLabel(pathname: string) {
  const page = SYSTEM_PAGES.find((p) => p.href === pathname);
  if (page) return page.label;
  if (pathname === "/components") return "All components";
  if (pathname.startsWith("/components/")) return titleize(pathname.split("/")[2] ?? "");
  if (pathname.startsWith("/brand/problocks/")) return titleize(pathname.split("/").pop() ?? "");
  return "Overview";
}

const noop = () => () => {};

export function CanvasToolbar({ meta }: { meta?: string }) {
  const pathname = usePathname();
  const { system } = useSystem();
  const { resolvedTheme } = useTheme();
  const { view, setView, viewport, zoom, fit, canvas, set, zoomIn, zoomOut, zoomTo, zoomToFit } =
    useCanvasView();
  const viewOption = useRadioNav(CANVAS_VIEWS, view, setView);
  const viewportOption = useRadioNav(
    VIEWPORT_IDS,
    viewport,
    (next) => set({ viewport: next }),
  );

  // The server cannot know which theme is stored, so resolvedTheme is only
  // trustworthy after mount. Reading it while rendering made /color's caption
  // say "light" on the server and "dark" in the browser, and React threw the
  // whole canvas away and re-rendered it. Same gate ClientOnly uses.
  const mounted = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

  const onProBlocks = pathname.startsWith("/brand/problocks/");
  const componentSlug = pathname.startsWith("/components/") && !pathname.startsWith("/components/custom/")
    ? pathname.split("/")[2]
    : null;
  const onComponentPage = componentSlug != null && (COMPONENTS as readonly string[]).includes(componentSlug);
  const onTokenPage = TOKEN_PAGES.includes(pathname);
  const showDocsPreviewToggle = onTokenPage || onComponentPage;
  const viewLabels = onComponentPage ? COMPONENT_VIEW_LABELS : TOKEN_VIEW_LABELS;

  const caption =
    meta ??
    pageMeta(pathname) ??
    (pathname === "/style"
      ? "Upstream's create-page demo, drawn in the selected style with every token you have set."
      : pathname === "/color"
        ? (() => {
            if (!mounted) return "";
            const theme = resolvedTheme === "dark" ? "dark" : "light";
            const overrides = Object.keys(system[theme]).length;
            return `Editing the ${theme} palette, ${overrides} ${overrides === 1 ? "override" : "overrides"}`;
          })()
        : onComponentPage
          ? (() => {
              const count = componentSlug ? RULE_COUNTS[componentSlug] ?? 0 : 0;
              return `${count} ${count === 1 ? "rule" : "rules"}`;
            })()
          : pathname === "/radius"
            ? `--radius: ${system.radius}rem`
            : `${system.name}: ${system.style.toLowerCase()} · ${system.baseColor} · ${system.icons}`);

  return (
    <div className="flex h-[var(--app-tabs-h)] shrink-0 items-center justify-between border-b border-app-line bg-app-surface px-[var(--app-section-pad-x)]">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2">
        <span className="font-[var(--app-weight-strong)] text-app-fg">{pageLabel(pathname)}</span>
        <span className="text-app-fg-subtle">{caption}</span>
      </nav>

      <div className="flex items-center gap-1">
        {showDocsPreviewToggle && (
          <div role="radiogroup" aria-label="Preview view" className="mr-2 flex items-center gap-0.5">
            {CANVAS_VIEWS.map((name, index) => (
              <button
                key={name}
                type="button"
                {...viewOption(index)}
                className={`h-7 rounded-[var(--app-radius-md)] px-2.5 ${
                  view === name
                    ? "bg-app-surface-active font-[var(--app-weight-strong)] text-app-fg-selected"
                    : "text-app-fg-muted hover:bg-app-surface-hover hover:text-app-fg"
                }`}
              >
                {viewLabels[name]}
              </button>
            ))}
          </div>
        )}

        {onProBlocks && (
          <div role="radiogroup" aria-label="Preview viewport" className="flex items-center">
            {VIEWPORTS.map(({ id, label, Icon }, index) => (
              <button
                key={id}
                type="button"
                {...viewportOption(index)}
                aria-label={label}
                className={`grid size-7 place-items-center rounded-[var(--app-radius-md)] ${
                  viewport === id
                    ? "bg-app-surface-active text-app-fg"
                    : "text-app-fg-subtle hover:bg-app-surface-hover hover:text-app-fg"
                }`}
              >
                <Icon size={16} stroke={1.75} />
              </button>
            ))}
          </div>
        )}

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <button
                type="button"
                aria-label="Canvas color"
                className={`ml-1 size-7 rounded-[var(--app-radius-md)] border border-app-line ${
                  CANVAS_COLORS.find((c) => c.id === canvas)?.swatch ?? "bg-app-canvas"
                } hover:border-app-line-strong`}
              />
            }
          />
          <DropdownMenuContent align="end">
            {CANVAS_COLORS.map((color) => (
              <DropdownMenuItem key={color.id} onClick={() => set({ canvas: color.id })}>
                <span className={`size-3.5 rounded-sm border border-app-line ${color.swatch}`} />
                {color.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <button
                type="button"
                aria-label={fit ? "Zoom, fit" : `Zoom, ${zoom}%`}
                className="flex h-7 items-center gap-1 rounded-[var(--app-radius-md)] px-2 text-app-fg hover:bg-app-surface-hover"
              >
                {fit ? "Fit" : `${zoom}%`}
                <IconChevronDown size={14} stroke={2} className="text-app-fg-subtle" />
              </button>
            }
          />
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={zoomIn}>
              Zoom in
              <span className="ml-auto text-app-fg-subtle">⌘ +</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={zoomOut}>
              Zoom out
              <span className="ml-auto text-app-fg-subtle">⌘ −</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={zoomToFit}>
              Zoom to fit
              <span className="ml-auto text-app-fg-subtle">whole width in view</span>
            </DropdownMenuItem>
            {ZOOM_PRESETS.map(({ zoom: step, label }) => (
              <DropdownMenuItem key={step} onClick={() => zoomTo(step)}>
                {label}
                {step === 100 && <span className="ml-auto text-app-fg-subtle">⌘ 0</span>}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
