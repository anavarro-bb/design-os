"use client";

import { IconChevronDown, IconComponents, IconFilter, IconPlus, IconX } from "@tabler/icons-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  componentUtilitySections,
  displayUtility,
  swatchFor,
  type MarkerSection,
} from "@/lib/component-utilities";
import { rulesFor } from "@/lib/component-rules-manifest";
import { markerDefaults } from "@/lib/marker-classes";
import { useLayerSelection } from "@/lib/layer-selection";
import { titleize } from "@/lib/nav";
import { RADIUS_STEPS, useSystem } from "@/lib/system-store";
import { CollapsibleSection, PanelSection } from "./primitives";
import { previewDocument } from "@/lib/preview-frame";

type Utility = { name: string; value: string };

/** Every class this system can make, written out in full - the clone's
 *  original flat list, still reachable from the filter control. */
function systemUtilitiesOf(system: ReturnType<typeof useSystem>["system"]): Utility[] {
  return [
    ...RADIUS_STEPS.map(({ token, factor }) => ({
      name: `rounded-${token.replace("--radius-", "")}`,
      value: `${+(system.radius * factor).toFixed(3)}rem`,
    })),
    { name: "rounded", value: `${system.radius}rem` },
    { name: "tracking-normal", value: `${system.tracking}em` },
    ...[1, 2, 3, 4, 6, 8].map((step) => ({
      name: `gap-${step}`,
      value: `${+(system.spacing * step).toFixed(3)}rem`,
    })),
    ...[2, 4, 6].map((step) => ({
      name: `p-${step}`,
      value: `${+(system.spacing * step).toFixed(3)}rem`,
    })),
  ];
}

/** The Utilities tab: the selected component's own utilities grouped by
 *  state, with the clone's system-generated list kept one filter choice
 *  away. */
export function UtilitiesPanel() {
  const { system, setMarker } = useSystem();
  const { selected, select, setClasses } = useLayerSelection();
  const pathname = usePathname() ?? "";
  const onComponentPage = pathname.startsWith("/components/");
  const slug = onComponentPage ? pathname.split("/")[2] : null;
  const rules = slug ? rulesFor(slug) : undefined;

  const [filter, setFilter] = useState("");
  const [source, setSource] = useState<"component" | "system">("component");
  const [adding, setAdding] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  // The Utilities tab can be opened before the Style tab ever ran its own
  // root-selection effect, so it selects the component's root the same way
  // component-panel.tsx does - otherwise there would be nothing to edit.
  useEffect(() => {
    if (!slug || selected) return;
    const id = window.setTimeout(() => {
      const root = previewDocument().querySelector<HTMLElement>(`.preview [data-slot="${slug}"]`);
      if (!root) return;
      root.dataset.layerId ||= `root-${slug}`;
      select({
        id: root.dataset.layerId,
        name: titleize(slug),
        slot: slug,
        tag: root.tagName.toLowerCase(),
        classes: root.className.split(/\s+/).filter(Boolean),
      });
    }, 80);
    return () => window.clearTimeout(id);
  }, [slug, selected, select]);

  if (!selected && !onComponentPage) {
    return (
      <PanelSection title="">
        <div className="grid place-items-center gap-1 py-10 text-center">
          <IconComponents size={20} stroke={1.75} className="text-app-fg-subtle" />
          <p className="text-app-fg">Utilities are per component</p>
          <p className="text-app-fg-subtle">
            Open a component page or ⌘-click an element on the canvas.
          </p>
        </div>
      </PanelSection>
    );
  }

  const sections: MarkerSection[] = rules
    ? componentUtilitySections(rules, titleize(slug ?? ""), (marker) => {
        if (marker.kind === "slot" && selected?.slot === marker.value) return selected.classes;
        const override = system.markers[marker.marker];
        if (override) return override;
        // The reference reads a component's utilities from the component
        // itself: .reference/class-rules.json carries the slot rules its CSS
        // exposed but no variant classes at all, while the installed cva has
        // every one. Button then reads 29 on its root and 99 in total, which
        // is what the reference's own panel shows. markerDefaults is that
        // resolution, shared with what applies an override to the preview.
        return markerDefaults(slug ?? "", marker);
      })
    : [];
  const componentTotal = sections.reduce((sum, section) => sum + section.classes.length, 0);

  const systemUtilities = systemUtilitiesOf(system);
  const q = filter.trim().toLowerCase();
  const showComponent = source === "component" && rules;

  const writeSection = (section: MarkerSection, next: string[]) => {
    if (section.marker.kind === "slot" && selected?.slot === section.marker.value) {
      setClasses(next);
    } else {
      setMarker(section.marker.marker, next);
    }
  };

  const removeUtility = (section: MarkerSection, className: string) =>
    writeSection(section, section.classes.filter((c) => c !== className));

  const commitAdd = (section: MarkerSection) => {
    const utility = draft.trim();
    // "A utility is one class, with no white space."
    if (!utility || /\s/.test(utility) || section.classes.includes(utility)) return;
    writeSection(section, [...section.classes, utility]);
    setAdding(null);
    setDraft("");
  };

  return (
    <>
      <PanelSection title="Utilities">
        <input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          aria-label="Search utilities"
          placeholder="Search utilities"
          className="h-7 w-full rounded-[var(--app-radius-md)] bg-app-surface-sunken px-2 text-app-fg outline-none placeholder:text-app-fg-subtle"
        />
        {rules && (
          <div className="relative mt-1 flex items-center">
            <IconFilter
              size={14}
              stroke={1.75}
              className="pointer-events-none absolute left-2 text-app-fg-subtle"
            />
            <select
              aria-label="Utilities source"
              value={source}
              onChange={(e) => setSource(e.target.value as typeof source)}
              className="h-7 w-full appearance-none rounded-[var(--app-radius-md)] bg-app-surface-sunken pl-7 pr-7 text-app-fg outline-none"
            >
              <option value="component">All ({componentTotal})</option>
              <option value="system">System utilities ({systemUtilities.length})</option>
            </select>
            <IconChevronDown
              size={14}
              stroke={1.75}
              className="pointer-events-none absolute right-2 text-app-fg-subtle"
            />
          </div>
        )}
      </PanelSection>

      {showComponent
        ? sections.map((section) => {
            const groups = q
              ? section.groups
                  .map((group) => ({
                    ...group,
                    classes: group.classes.filter((c) => c.toLowerCase().includes(q)),
                  }))
                  .filter((group) => group.classes.length > 0)
              : section.groups;
            if (q && groups.length === 0) return null;
            return (
              <CollapsibleSection key={section.marker.marker} title={`${section.title}  ${section.classes.length}`}>
                {groups.length === 0 ? (
                  <p className="text-app-fg-subtle">No utilities of its own</p>
                ) : (
                  groups.map((group) => {
                    const key = `${section.marker.marker}:${group.kind}`;
                    return (
                      <div key={key} className="grid gap-1">
                        <div className="flex items-center justify-between gap-2 pl-1">
                          <span className="flex items-center gap-1.5 text-app-fg-muted">
                            {group.label}
                            {group.trigger && (
                              <span className="font-app-mono text-app-fg-subtle">{group.trigger}</span>
                            )}
                          </span>
                          <span className="font-app-mono text-app-fg-subtle">{group.classes.length}</span>
                        </div>
                        <ul className="flex flex-wrap gap-1 pl-1">
                          {group.classes.map((className) => {
                            const { text, qualifier } = displayUtility(className, group.kind);
                            const swatch = swatchFor(className);
                            return (
                              <li key={className}>
                                <span className="flex h-6 items-center gap-1 rounded-[var(--app-radius-chip)] bg-app-surface-sunken pr-1 pl-2 font-app-mono text-app-fg">
                                  {swatch && (
                                    <span
                                      aria-hidden
                                      className="size-2 shrink-0 rounded-full"
                                      style={{ background: swatch }}
                                    />
                                  )}
                                  {text}
                                  {qualifier && (
                                    <span className="text-app-fg-subtle">{qualifier}</span>
                                  )}
                                  <button
                                    type="button"
                                    aria-label={`Remove ${className}`}
                                    onClick={() => removeUtility(section, className)}
                                    className="text-app-fg-subtle hover:text-app-fg"
                                  >
                                    <IconX size={12} stroke={2} />
                                  </button>
                                </span>
                              </li>
                            );
                          })}
                          <li>
                            {adding === key ? (
                              <span className="flex h-6 items-center gap-1 rounded-[var(--app-radius-chip)] bg-app-surface-sunken pr-1 pl-2 font-app-mono text-app-fg">
                                <input
                                  autoFocus
                                  value={draft}
                                  onChange={(e) => setDraft(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") commitAdd(section);
                                    if (e.key === "Escape") {
                                      setAdding(null);
                                      setDraft("");
                                    }
                                  }}
                                  onBlur={() => commitAdd(section)}
                                  aria-label={`Add a utility to ${group.label}`}
                                  placeholder="rounded-xl"
                                  className="h-5 w-24 min-w-0 bg-transparent outline-none placeholder:text-app-fg-subtle"
                                />
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  setAdding(key);
                                  setDraft("");
                                }}
                                aria-label={`Add a utility to ${group.label}`}
                                className="flex h-6 items-center gap-1 rounded-[var(--app-radius-chip)] bg-app-surface-sunken pr-2 pl-1.5 text-app-fg-subtle hover:text-app-fg"
                              >
                                <IconPlus size={12} stroke={2} />
                                Add
                              </button>
                            )}
                          </li>
                        </ul>
                      </div>
                    );
                  })
                )}
              </CollapsibleSection>
            );
          })
        : (
            <PanelSection title="">
              {(() => {
                const shown = systemUtilities.filter((u) => u.name.toLowerCase().includes(q));
                return shown.length === 0 ? (
                  <p className="text-app-fg-subtle">
                    No rule matches. utility matches by substring: try a shorter fragment.
                  </p>
                ) : (
                  <ul className="grid gap-[var(--app-row-gap)]">
                    {shown.map((u) => (
                      <li key={u.name} className="flex h-7 items-center justify-between gap-2">
                        <span className="truncate font-app-mono text-app-fg">.{u.name}</span>
                        <span className="shrink-0 font-app-mono text-app-fg-subtle">{u.value}</span>
                      </li>
                    ))}
                  </ul>
                );
              })()}
            </PanelSection>
          )}
    </>
  );
}
