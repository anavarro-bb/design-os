"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { INSPECTOR_TABS } from "@/lib/nav";
import { useRadioNav } from "@/lib/radio-nav";
import { ColorPanel } from "./panels/color-panel";
import { ComponentPanel } from "./panels/component-panel";
import { ControlsPanel } from "./panels/controls-panel";
import { IconsPanel } from "./panels/icons-panel";
import { ProBlocksPanel } from "./panels/problocks-panel";
import { RadiusPanel } from "./panels/radius-panel";
import { ShadowPanel } from "./panels/shadow-panel";
import { SpacingPanel } from "./panels/spacing-panel";
import { StylePanel } from "./panels/style-panel";
import { SystemPanel } from "./panels/system-panel";
import { TypographyPanel } from "./panels/typography-panel";

/** Each of these already renders behind the Suspense fallback below - loaded
 *  on demand instead of bundled into every route's shared chunk, since they're
 *  the only panels that pull a full generated manifest (ProBlocks, component
 *  rules, lint rules) just for this one, rarely-opened tab. */
const AgentPanel = dynamic(() => import("./panels/agent-panel").then((mod) => mod.AgentPanel));
const UtilitiesPanel = dynamic(() =>
  import("./panels/utilities-panel").then((mod) => mod.UtilitiesPanel),
);
const LintPanel = dynamic(() => import("./panels/lint-panel").then((mod) => mod.LintPanel));

/** The Style tab follows the page, as in the reference. */
const STYLE_PANELS: Record<string, () => React.JSX.Element> = {
  "/color": ColorPanel,
  "/controls": ControlsPanel,
  "/icons": IconsPanel,
  "/radius": RadiusPanel,
  "/shadow": ShadowPanel,
  "/spacing": SpacingPanel,
  "/style": StylePanel,
  "/typography": TypographyPanel,
};

/** Each tab names itself while it loads, as the reference does. */
function TabLoading({ label }: { label: string }) {
  return (
    <p className="px-[var(--app-section-pad-x)] py-[var(--app-section-pad-y)] text-app-fg-subtle">
      {label}
    </p>
  );
}

type InspectorTab = (typeof INSPECTOR_TABS)[number];

/** The mounted Inspector's own setter, so a panel can send the user to another
 *  tab the way the reference's "See Utilities" footer does. One Inspector is
 *  mounted at a time (it lives in the shell layout, not in a route segment),
 *  so a module-level handle is enough and avoids a store for one button. */
let openTab: ((tab: InspectorTab) => void) | null = null;

export function openInspectorTab(tab: InspectorTab) {
  openTab?.(tab);
}

export function Inspector() {
  const pathname = usePathname();
  const [tab, setTab] = useState<InspectorTab>("Style");
  const tabOption = useRadioNav(INSPECTOR_TABS, tab, setTab);

  useEffect(() => {
    openTab = setTab;
    return () => {
      if (openTab === setTab) openTab = null;
    };
  }, []);

  // "Press [1] to [4] to switch between Style, Agent, Utilities and Lint."
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      if (target?.isContentEditable) return;
      const index = Number.parseInt(event.key, 10) - 1;
      if (index >= 0 && index < INSPECTOR_TABS.length) setTab(INSPECTOR_TABS[index]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const componentSlug = pathname.startsWith("/components/")
    ? pathname.split("/")[2]
    : null;
  const onProBlocks = pathname.startsWith("/brand/problocks/");
  const StylePanel = STYLE_PANELS[pathname] ?? SystemPanel;

  return (
    <aside
      aria-label="Inspector"
      className="flex h-full min-h-0 flex-col border-l border-app-line bg-app-surface"
    >
      <div
        role="radiogroup"
        aria-label="Inspector tab"
        className="flex h-[var(--app-tabs-h)] shrink-0 items-center gap-1 border-b border-app-line px-2"
      >
        {INSPECTOR_TABS.map((name, index) => (
          <button
            key={name}
            type="button"
            {...tabOption(index)}
            title={
              name === "Lint"
                ? "Lock a style on the Lint tab and agents can't change it."
                : undefined
            }
            className={`h-7 rounded-[var(--app-radius-md)] px-2 ${
              tab === name
                ? "bg-app-surface-active font-[var(--app-weight-strong)] text-app-fg-selected"
                : "text-app-fg-muted hover:bg-app-surface-hover hover:text-app-fg"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {tab === "Style" &&
          (onProBlocks ? (
            <ProBlocksPanel />
          ) : componentSlug && componentSlug !== "custom" ? (
            <ComponentPanel slug={componentSlug} />
          ) : (
            <StylePanel />
          ))}
        {tab === "Agent" && (
          <Suspense fallback={<TabLoading label="Loading the Agent tab…" />}>
            <AgentPanel />
          </Suspense>
        )}
        {tab === "Utilities" && (
          <Suspense fallback={<TabLoading label="Loading the Utilities tab…" />}>
            <UtilitiesPanel />
          </Suspense>
        )}
        {tab === "Lint" && (
          <Suspense fallback={<TabLoading label="Loading the Lint tab…" />}>
            <LintPanel />
          </Suspense>
        )}
      </div>
    </aside>
  );
}
