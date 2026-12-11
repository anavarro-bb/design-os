"use client";

import { IconCircleCheck, IconRefresh } from "@tabler/icons-react";
import { DocsPage, DocsSection, SpecCard } from "@/components/editor/docs-section";
import { EditorCanvas } from "@/components/editor/editor-canvas";
import { COMPONENT_RULES, RULE_COUNTS } from "@/lib/component-rules-manifest";
import { useSystem } from "@/lib/system-store";
import { runUpdateCheck } from "@/lib/update-run";

const DIFF_GROUPS = [
  { label: "Added", key: "added" as const, tone: "text-app-success-text" },
  { label: "Removed", key: "removed" as const, tone: "text-app-danger-text" },
  { label: "Kept", key: "kept" as const, tone: "text-app-fg-subtle" },
];

/** Review shadcn updates: a real diff of this system against the app's
 *  snapshot, not a label next to whichever components were touched. */
export default function UpdatesPage() {
  const { system } = useSystem();
  const report = runUpdateCheck(system);
  const editedComponents = new Set(report.components.map((component) => component.name));

  return (
    <EditorCanvas>
      <DocsPage>
        <DocsSection
          title="Review updates"
          description="This system compared against the app's snapshot: every marker it overrides, every token it sets, and every foundation value it changed."
        >
          <div className="grid gap-4 md:grid-cols-3">
            {(
              [
                ["Markers overridden", report.markerCount],
                ["Tokens overridden", report.tokenCount],
                ["Foundation values changed", report.foundationCount],
              ] as const
            ).map(([label, value]) => (
              <div
                key={label}
                className="rounded-[var(--app-radius-lg)] border border-app-line bg-app-surface px-4 py-3"
              >
                <p className="text-app-fg-muted">{label}</p>
                <p className="mt-1 text-app-ui-lg leading-app-ui-lg font-[var(--app-weight-strong)] text-app-fg">
                  {value}
                </p>
              </div>
            ))}
          </div>
          <p className="text-app-fg-subtle">
            {report.upToDate ? "The upstream check is turned off." : "An upstream pin needs a commit."}
          </p>
          {!report.upToDate && <p className="text-app-fg-subtle">Resolve upstream conflicts first</p>}
          {report.upToDate && (
            <p className="rounded-[var(--app-radius-lg)] border border-app-line bg-app-surface px-4 py-3 text-app-fg-muted">
              This system is already on the app&apos;s snapshot.
            </p>
          )}
        </DocsSection>

        {report.components.length > 0 && (
          <DocsSection
            title="Components"
            description="Every marker this system overrides, and the utilities it added, removed and kept against what that marker ships."
          >
            <ul className="flex flex-col gap-4">
              {report.components.map((component) => (
                <li
                  key={component.name}
                  className="rounded-[var(--app-radius-lg)] border border-app-line bg-app-surface p-4"
                >
                  <p className="flex items-center gap-2 font-[var(--app-weight-strong)] text-app-fg">
                    <IconRefresh size={14} stroke={1.75} className="text-app-warning-text" />
                    {component.name}
                    <span className="font-app-mono text-app-fg-subtle">
                      {component.markers.length} of {RULE_COUNTS[component.name] ?? component.markers.length}{" "}
                      markers
                    </span>
                  </p>
                  <ul className="mt-3 flex flex-col gap-3">
                    {component.markers.map((marker) => (
                      <li key={marker.marker} className="flex flex-col gap-1.5 pl-5">
                        <p className="font-app-mono text-app-fg-subtle">{marker.marker}</p>
                        {DIFF_GROUPS.map(({ label, key, tone }) => {
                          const classes = marker[key];
                          if (classes.length === 0) return null;
                          return (
                            <p key={label} className="flex flex-wrap items-baseline gap-1.5">
                              <span className={`font-[var(--app-weight-strong)] ${tone}`}>{label}</span>
                              <span className="flex flex-wrap gap-1 font-app-mono text-app-fg-subtle">
                                {classes.map((cls) => (
                                  <code
                                    key={cls}
                                    className="rounded-[var(--app-radius-sm)] bg-app-surface-sunken px-1 py-0.5"
                                  >
                                    {cls}
                                  </code>
                                ))}
                              </span>
                            </p>
                          );
                        })}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </DocsSection>
        )}

        {report.tokens.length > 0 && (
          <DocsSection title="Tokens" description="Custom properties this system overrides, by theme.">
            <div className="grid gap-4 md:grid-cols-2">
              {(["light", "dark"] as const).map((theme) => {
                const themeTokens = report.tokens.filter((token) => token.theme === theme);
                return (
                  <SpecCard key={theme} caption={`${theme} · ${themeTokens.length} overridden`}>
                    <ul className="flex w-full flex-col gap-1 p-4">
                      {themeTokens.length === 0 ? (
                        <li className="text-app-fg-subtle">No overrides</li>
                      ) : (
                        themeTokens.map((token) => (
                          <li
                            key={token.token}
                            className="flex items-baseline justify-between gap-2 font-app-mono"
                          >
                            <span className="text-app-fg">--{token.token}</span>
                            <span className="text-app-fg-subtle">{token.value}</span>
                          </li>
                        ))
                      )}
                    </ul>
                  </SpecCard>
                );
              })}
            </div>
          </DocsSection>
        )}

        {report.foundations.length > 0 && (
          <DocsSection
            title="Foundations"
            description="Style, radius, spacing, typography, shadow seed and icon settings that differ from the app's snapshot, old value to new."
          >
            <ul className="divide-y divide-app-line overflow-hidden rounded-[var(--app-radius-lg)] border border-app-line bg-app-surface">
              {report.foundations.map((foundation) => (
                <li key={foundation.key} className="flex items-center gap-3 px-4 py-2">
                  <span className="flex-1 text-app-fg">{foundation.label}</span>
                  <span className="font-app-mono text-app-fg-subtle line-through">{foundation.oldValue}</span>
                  <span className="font-app-mono text-app-fg">{foundation.newValue}</span>
                </li>
              ))}
            </ul>
          </DocsSection>
        )}

        <DocsSection
          title="Registry"
          description="Every component this system installs, and whether it still matches the style."
        >
          <ul className="grid gap-[var(--app-row-gap)] md:grid-cols-2">
            {COMPONENT_RULES.map((component) => {
              const isEdited = editedComponents.has(component.name);
              return (
                <li
                  key={component.name}
                  className="flex items-center gap-2 rounded-[var(--app-radius-md)] border border-app-line bg-app-surface px-3 py-1.5"
                >
                  {isEdited ? (
                    <IconRefresh size={14} stroke={1.75} className="text-app-warning-text" />
                  ) : (
                    <IconCircleCheck size={14} stroke={1.75} className="text-app-success-text" />
                  )}
                  <span className="flex-1 truncate text-app-fg">{component.name}</span>
                  <span className="font-app-mono text-app-fg-subtle">
                    {RULE_COUNTS[component.name] ?? component.markers.length}
                  </span>
                </li>
              );
            })}
          </ul>
        </DocsSection>
      </DocsPage>
    </EditorCanvas>
  );
}
