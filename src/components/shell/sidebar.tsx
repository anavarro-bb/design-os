"use client";

import {
  IconPlugConnected,
  IconAdjustmentsHorizontal, IconChecklist, IconChevronDown, IconChevronRight,
  IconComponents, IconDroplet, IconIcons, IconLayoutBoardSplit,
  IconLayoutDashboard, IconLayoutGrid, IconRadiusTopLeft, IconRefresh, IconSearch,
  IconShadow, IconSpacingHorizontal, IconStack2, IconStar, IconTypography,
} from "@tabler/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCustomComponents } from "@/lib/custom-components";
import { COMPONENTS, PROBLOCKS, SYSTEM_PAGES, slugify, titleize } from "@/lib/nav";

const ICONS = {
  LayoutDashboard: IconLayoutDashboard,
  Stack2: IconStack2,
  Droplet: IconDroplet,
  Typography: IconTypography,
  RadiusTopLeft: IconRadiusTopLeft,
  Shadow: IconShadow,
  SpacingHorizontal: IconSpacingHorizontal,
  AdjustmentsHorizontal: IconAdjustmentsHorizontal,
  Icons: IconIcons,
  Star: IconStar,
  LayoutBoardSplit: IconLayoutBoardSplit,
  Checklist: IconChecklist,
  Refresh: IconRefresh,
  PlugConnected: IconPlugConnected,
} as const;

const ICON = { size: 16, stroke: 1.75 } as const;

const ROW =
  "flex h-7 items-center gap-2 rounded-[var(--app-radius-md)] px-2 text-app-fg-muted hover:bg-app-surface-hover hover:text-app-fg";
const ROW_ACTIVE = "bg-app-surface-active text-app-fg-selected";

function GroupHeader({
  label,
  open,
  onToggle,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="flex h-7 w-full items-center gap-1.5 px-2 font-[var(--app-weight-strong)] text-app-fg"
    >
      {open ? <IconChevronDown size={14} stroke={2} /> : <IconChevronRight size={14} stroke={2} />}
      {label}
    </button>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Record<string, boolean>>({
    custom: true,
    defaults: true,
    problocks: true,
  });
  const toggle = (key: string) => setOpen((s) => ({ ...s, [key]: !s[key] }));

  const { items: customComponents } = useCustomComponents();

  const q = query.trim().toLowerCase();
  // Updates and Connect are real routes (reachable from the command menu) but
  // the reference's page list ends at Lint, so the sidebar leaves them out.
  const pages = SYSTEM_PAGES.filter(
    (p) => p.href !== "/updates" && p.href !== "/connect" && p.label.toLowerCase().includes(q),
  );
  const components = COMPONENTS.filter((c) => c.includes(q.replace(/\s+/g, "-")));
  const problocks = PROBLOCKS.map(({ group, items }) => ({
    group,
    items: items.filter((item) => !q || item.toLowerCase().includes(q)),
  })).filter(({ group, items }) => items.length > 0 || group.toLowerCase().includes(q));

  const nothingMatches =
    q.length > 0 && pages.length === 0 && components.length === 0 && problocks.length === 0;

  return (
    <nav aria-label="Design system" className="flex h-full min-h-0 flex-col bg-app-surface">
      <div className="flex h-[var(--app-tabs-h)] shrink-0 items-center px-2">
        <div className="flex h-8 w-full items-center gap-2 rounded-[var(--app-radius-control)] bg-app-surface-sunken px-2.5">
          <IconSearch size={14} stroke={1.75} className="shrink-0 text-app-fg-subtle" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            aria-label="Filter pages"
            className="w-full bg-transparent text-app-fg outline-none placeholder:text-app-fg-subtle"
          />
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-4">
        {nothingMatches && (
          <p className="px-2 py-3 text-app-fg-subtle">
            No page or component matches. Try fewer letters.
          </p>
        )}
        <ul>
          {pages.map((page) => {
            const Icon = ICONS[page.icon as keyof typeof ICONS];
            const active = pathname === page.href;
            return (
              <li key={page.href}>
                <Link href={page.href} className={`${ROW} ${active ? ROW_ACTIVE : ""}`}>
                  <Icon {...ICON} className="shrink-0" />
                  {page.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-4">
          <GroupHeader label="Custom components" open={open.custom} onToggle={() => toggle("custom")} />
          {open.custom && (
            <>
              {customComponents.length > 0 && (
                <ul>
                  {customComponents.map((component) => {
                    const href = `/components/custom/${component.id}`;
                    return (
                      <li key={component.id}>
                        <Link
                          href={href}
                          className={`${ROW} ${pathname === href ? ROW_ACTIVE : ""}`}
                        >
                          <IconComponents {...ICON} className="shrink-0 text-app-fg-subtle" />
                          {component.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
              <div className="mt-1 rounded-[var(--app-radius-lg)] bg-app-surface-sunken p-4 text-app-fg-muted">
                <p className="leading-app-ui-sm">
                  Custom components are part of Pro. Ask the agent for a component shadcn does not
                  ship, like a colour picker, and it lands here, styled like the rest.
                </p>
                <Link
                  href="/account/plans"
                  className="mx-auto mt-3 flex h-7 w-fit items-center rounded-[var(--app-radius-control)] bg-app-accent px-2.5 font-[var(--app-weight-strong)] text-app-accent-contrast hover:bg-app-accent-hover"
                >
                  See plans
                </Link>
              </div>
            </>
          )}
        </div>

        <div className="mt-4">
          <GroupHeader label="Default Components" open={open.defaults} onToggle={() => toggle("defaults")} />
          {open.defaults && (
            <ul>
              <li>
                <Link
                  href="/components"
                  className={`${ROW} ${pathname === "/components" ? ROW_ACTIVE : ""}`}
                >
                  <IconLayoutGrid {...ICON} className="shrink-0" />
                  All components
                </Link>
              </li>
              {components.map((slug) => {
                const href = `/components/${slug}`;
                return (
                  <li key={slug}>
                    <Link href={href} className={`${ROW} ${pathname === href ? ROW_ACTIVE : ""}`}>
                      <IconComponents {...ICON} className="shrink-0 text-app-fg-subtle" />
                      {titleize(slug)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="mt-4">
          <GroupHeader label="ProBlocks" open={open.problocks} onToggle={() => toggle("problocks")} />
          {open.problocks && (
            <ul>
              {problocks.map(({ group, items }) => {
                const key = `pb-${group}`;
                const groupOpen = open[key];
                return (
                  <li key={group}>
                    <button
                      type="button"
                      onClick={() => toggle(key)}
                      aria-expanded={!!groupOpen}
                      className={`${ROW} w-full`}
                    >
                      {groupOpen ? (
                        <IconChevronDown size={14} stroke={2} className="shrink-0" />
                      ) : (
                        <IconChevronRight size={14} stroke={2} className="shrink-0" />
                      )}
                      {group}
                    </button>
                    {groupOpen && items.length > 0 && (
                      <ul className="ml-2">
                        {items.map((item) => {
                          const href = `/brand/problocks/${slugify(group)}/${slugify(item)}`;
                          return (
                            <li key={item}>
                              <Link
                                href={href}
                                className={`${ROW} ${pathname === href ? ROW_ACTIVE : ""}`}
                              >
                                <IconLayoutBoardSplit
                                  {...ICON}
                                  className="shrink-0 text-app-fg-subtle"
                                />
                                {item}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </nav>
  );
}
