"use client";

import { IconAlertTriangle, IconCircleCheck, IconHelpCircle, IconLock } from "@tabler/icons-react";
import { DocsPage, DocsSection, SpecCard } from "@/components/editor/docs-section";
import { EditorCanvas } from "@/components/editor/editor-canvas";
import { LINT_RULES, SEVERITY_LABEL, useLintPolicy } from "@/lib/lint-policy";
import { runLintChecks } from "@/lib/lint-run";
import { systemVars, useSystem } from "@/lib/system-store";

const CONTRAST_PAIRS: Record<string, [string, string]> = {
  "contrast/body": ["foreground", "background"],
  "contrast/primary": ["primary-foreground", "primary"],
};

export default function LintPage() {
  const { system } = useSystem();
  const { policy } = useLintPolicy();
  const checks = runLintChecks(system);

  const active = LINT_RULES.filter((rule) => (policy.severity[rule.id] ?? "warn") !== "off");
  let blocking = 0;
  let warning = 0;
  let passing = 0;
  let unchecked = 0;
  for (const rule of active) {
    const result = checks[rule.id];
    if (!result || result.passes === null) unchecked += 1;
    else if (result.passes) passing += 1;
    else if ((policy.severity[rule.id] ?? "warn") === "block") blocking += 1;
    else warning += 1;
  }

  const lightVars = systemVars(system, "light");
  const darkVars = systemVars(system, "dark");
  const contrastRules = LINT_RULES.filter((rule) => rule.id in CONTRAST_PAIRS);
  const otherRules = LINT_RULES.filter((rule) => !(rule.id in CONTRAST_PAIRS));

  return (
    <EditorCanvas>
      <DocsPage>
        <DocsSection
          title="Result"
          description="Every rule run against this system's own component classes and token overrides, not the policy's defaults."
        >
          <div className="grid gap-4 md:grid-cols-4">
            {(
              [
                ["Agents must fix", blocking],
                ["Allowed with a warning", warning],
                ["Passing", passing],
                ["Not checked here", unchecked],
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
        </DocsSection>

        <DocsSection
          title="Contrast"
          description="Measured from this system's actual tokens in both themes against the WCAG AA floor, not asserted."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {contrastRules.map((rule) => {
              const result = checks[rule.id];
              const [fgToken, bgToken] = CONTRAST_PAIRS[rule.id];
              return (
                <SpecCard
                  key={rule.id}
                  caption={`${rule.title} · ${result?.passes ? "passes" : "fails"}`}
                >
                  <div className="flex w-full">
                    {(
                      [
                        ["Light", lightVars],
                        ["Dark", darkVars],
                      ] as const
                    ).map(([label, vars]) => {
                      const fg = vars[`--${fgToken}`] ?? "";
                      const bg = vars[`--${bgToken}`] ?? "";
                      return (
                        <div
                          key={label}
                          className="flex flex-1 flex-col items-center justify-center gap-1 p-6"
                          style={{ backgroundColor: bg, color: fg }}
                        >
                          <span className="font-[var(--app-weight-strong)]">Aa</span>
                          <span className="text-xs opacity-80">{label}</span>
                        </div>
                      );
                    })}
                  </div>
                </SpecCard>
              );
            })}
          </div>
          <p className="text-app-fg-subtle">{contrastRules.map((rule) => checks[rule.id]?.note).filter(Boolean).join(" ")}</p>
        </DocsSection>

        <DocsSection
          title="Rules"
          description="These rules ship with your system. Agents and developers get an error when they break one; a locked rule they cannot change."
        >
          <ul className="divide-y divide-app-line overflow-hidden rounded-[var(--app-radius-lg)] border border-app-line bg-app-surface">
            {otherRules.map((rule) => {
              const severity = policy.severity[rule.id] ?? "warn";
              const locked = !!policy.locked[rule.id];
              const result = checks[rule.id];
              const unknown = !result || result.passes === null;
              const passes = !unknown && result.passes;

              return (
                <li key={rule.id} className="flex flex-col gap-2 px-4 py-3">
                  <div className="flex items-start gap-3">
                    {unknown ? (
                      <IconHelpCircle size={16} stroke={1.75} className="mt-0.5 text-app-fg-subtle" />
                    ) : passes ? (
                      <IconCircleCheck size={16} stroke={1.75} className="mt-0.5 text-app-success-text" />
                    ) : (
                      <IconAlertTriangle
                        size={16}
                        stroke={1.75}
                        className={`mt-0.5 ${
                          severity === "block" ? "text-app-danger-text" : "text-app-warning-text"
                        }`}
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-1.5 font-[var(--app-weight-strong)] text-app-fg">
                        {rule.title}
                        {locked && (
                          <span className="flex items-center gap-1 font-[var(--app-weight-normal)] text-app-fg-subtle">
                            <IconLock size={12} stroke={1.75} />
                            Locked by style
                          </span>
                        )}
                      </p>
                      <p className="text-app-fg-muted">{rule.detail}</p>
                      <p className="mt-1 text-app-fg-subtle">
                        {unknown ? "Not checked here" : SEVERITY_LABEL[severity]}
                      </p>
                    </div>
                    <span className="font-app-mono text-app-fg-subtle">{rule.id}</span>
                  </div>

                  {unknown && result?.note && (
                    <p className="pl-7 text-app-fg-subtle">{result.note}</p>
                  )}

                  {!unknown && !passes && result && (
                    <div className="flex flex-col gap-1.5 pl-7">
                      {result.note && <p className="text-app-fg-subtle">{result.note}</p>}
                      <ul className="flex flex-col gap-1">
                        {result.offenders.map((offender) => (
                          <li key={offender.component} className="flex flex-wrap items-baseline gap-1.5">
                            <span className="font-[var(--app-weight-strong)] text-app-fg">
                              {offender.component}
                            </span>
                            <span className="flex flex-wrap gap-1 font-app-mono text-app-fg-subtle">
                              {offender.classes.map((cls) => (
                                <code
                                  key={cls}
                                  className="rounded-[var(--app-radius-sm)] bg-app-surface-sunken px-1 py-0.5"
                                >
                                  {cls}
                                </code>
                              ))}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </DocsSection>

        <DocsSection
          title="Restyling"
          description="Whether agents may change how each component looks."
        >
          <p className="rounded-[var(--app-radius-lg)] border border-app-line bg-app-surface px-4 py-3 text-app-fg">
            {policy.restyling
              ? "Components keep their look: agents can't restyle them"
              : "Turn on Restyling so agents keep each component's look"}
          </p>
        </DocsSection>
      </DocsPage>
    </EditorCanvas>
  );
}
