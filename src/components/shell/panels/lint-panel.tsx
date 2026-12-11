"use client";

import { IconAlertTriangle, IconCircleCheck, IconLock, IconLockOpen } from "@tabler/icons-react";
import { useState } from "react";
import {
  LINT_PRESETS,
  LINT_RULES,
  LINT_SCOPES,
  SEVERITY_LABEL,
  useLintPolicy,
  type Severity,
} from "@/lib/lint-policy";
import { matchesRuleFilter } from "@/lib/lint-rules";
import { PanelRow, PanelSection, ResetButton } from "./primitives";

const OPTIONS: { value: Severity; short: string }[] = [
  { value: "off", short: "Off" },
  { value: "warn", short: "Warn" },
  { value: "block", short: "Block" },
];

/** The Lint tab: the policy as it applies to this system, and its locks. */
export function LintPanel() {
  const {
    policy,
    setSeverity,
    toggleLock,
    setRestyling,
    setScope,
    applyPreset,
    resetRule,
    resetRules,
    edited,
    anyLocked,
  } = useLintPolicy();
  const [ruleFilter, setRuleFilter] = useState("");
  const shownRules = LINT_RULES.filter((rule) => matchesRuleFilter(rule, ruleFilter));

  return (
    <>
      <PanelSection title="Lint policy">
        <p className="text-app-fg-muted">
          These rules ship with your system. Agents and developers get an error when they break
          one.
        </p>
        <select
          aria-label="Lint policy preset"
          defaultValue=""
          onChange={(event) => {
            if (event.target.value) applyPreset(event.target.value);
            event.currentTarget.selectedIndex = 0;
          }}
          className="h-7 w-full rounded-[var(--app-radius-md)] bg-app-surface-sunken px-1.5 text-app-fg outline-none"
        >
          <option value="">Pick a starting point</option>
          {LINT_PRESETS.map((preset) => (
            <option key={preset.label} value={preset.label}>
              {preset.label}
            </option>
          ))}
        </select>
        <PanelRow label="Where it is checked">
          <select
            aria-label="Lint scope"
            value={policy.scope}
            onChange={(event) => setScope(event.target.value as typeof policy.scope)}
            className="h-7 w-[180px] rounded-[var(--app-radius-md)] bg-app-surface-sunken px-1.5 text-app-fg outline-none"
          >
            {LINT_SCOPES.map((scope) => (
              <option key={scope.value} value={scope.value}>
                {scope.label}
              </option>
            ))}
          </select>
        </PanelRow>
        {/* The stored policy is untrusted input (another build, a hand-edited
            localStorage entry), so a scope outside LINT_SCOPES is named rather
            than silently read as one of them. */}
        {!LINT_SCOPES.some((scope) => scope.value === policy.scope) && (
          <p className="text-app-danger-text">Unknown lock scope.</p>
        )}
        <PanelRow label="Edited rules">
          <div className="flex items-center gap-1">
            <span>{edited}</span>
            <ResetButton label="Reset rules" onReset={resetRules} />
          </div>
        </PanelRow>
        {!anyLocked && <p className="text-app-fg-subtle">Locks are off</p>}
      </PanelSection>

      <PanelSection title="Restyling">
        <PanelRow label="Keep component looks">
          <button
            type="button"
            role="switch"
            aria-checked={policy.restyling}
            aria-label="Restyling"
            onClick={() => setRestyling(!policy.restyling)}
            className={`h-5 w-9 rounded-[var(--app-radius-full)] p-0.5 transition-colors ${
              policy.restyling ? "bg-app-accent" : "bg-app-switch-track-off"
            }`}
          >
            <span
              className={`block size-4 rounded-full bg-app-surface transition-transform ${
                policy.restyling ? "translate-x-4" : ""
              }`}
            />
          </button>
        </PanelRow>
        <p className="text-app-fg-subtle">
          {policy.restyling
            ? "Components keep their look: agents can't restyle them"
            : "Turn on Restyling so agents keep each component's look"}
        </p>
      </PanelSection>

      <PanelSection title="Rules">
        <input
          value={ruleFilter}
          onChange={(event) => setRuleFilter(event.target.value)}
          aria-label="Filter rules"
          placeholder="Filter rules"
          className="h-7 w-full rounded-[var(--app-radius-md)] bg-app-surface-sunken px-1.5 text-app-fg outline-none placeholder:text-app-fg-subtle"
        />
        {shownRules.length === 0 && (
          <p className="text-app-fg-subtle">
            No rule matches. utility matches by substring: try a shorter fragment, or only the
            component filter.
          </p>
        )}
        <ul className="grid gap-2">
          {shownRules.map((rule) => {
            const severity = policy.severity[rule.id] ?? "warn";
            const locked = !!policy.locked[rule.id];
            return (
              <li key={rule.id} className="grid gap-1">
                <div className="flex items-center gap-2">
                  {rule.passes ? (
                    <IconCircleCheck size={14} stroke={1.75} className="text-app-success-text" />
                  ) : (
                    <IconAlertTriangle
                      size={14}
                      stroke={1.75}
                      className="text-app-warning-text"
                    />
                  )}
                  <span className="min-w-0 flex-1 truncate text-app-fg">{rule.title}</span>
                  <ResetButton label="Reset rule" onReset={() => resetRule(rule.id)} />
                  <button
                    type="button"
                    aria-label={locked ? `Unlock ${rule.title}` : `Lock ${rule.title}`}
                    aria-pressed={locked}
                    title={
                      locked
                        ? "Click to unlock."
                        : "Click to lock."
                    }
                    onClick={() => toggleLock(rule.id)}
                    className="grid size-5 place-items-center rounded-[var(--app-radius-sm)] text-app-fg-subtle hover:bg-app-surface-hover hover:text-app-fg"
                  >
                    {locked ? (
                      <IconLock size={12} stroke={1.75} />
                    ) : (
                      <IconLockOpen size={12} stroke={1.75} />
                    )}
                  </button>
                </div>
                <div
                  role="radiogroup"
                  aria-label={`${rule.title} severity`}
                  className="flex gap-0.5 pl-5"
                >
                  {OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={severity === option.value}
                      disabled={locked}
                      title={option.value === "block" ? "Block: agents must fix it" : undefined}
                      onClick={() => setSeverity(rule.id, option.value)}
                      className={`h-6 flex-1 rounded-[var(--app-radius-sm)] ${
                        severity === option.value
                          ? "bg-app-surface-active font-[var(--app-weight-strong)] text-app-fg-selected"
                          : "bg-app-surface-sunken text-app-fg-muted hover:bg-app-surface-hover"
                      } disabled:opacity-40`}
                    >
                      {option.short}
                    </button>
                  ))}
                </div>
                <p className="pl-5 text-app-fg-subtle">{rule.detail}</p>
                <p className="pl-5 text-app-fg-subtle">{SEVERITY_LABEL[severity]}</p>
                {locked && (
                  <>
                    <p className="pl-5 text-app-fg-subtle">
                      Only this team&apos;s admins change Lint locks. Ask an admin to change it.
                    </p>
                    <p className="pl-5 text-app-fg-subtle">
                      Do not retry a locked change, on this rule or another of the component&apos;s
                      rules.
                    </p>
                    <p className="pl-5 text-app-fg-subtle">
                      The call&apos;s other changes are not locked: resend them on their own if they
                      still make sense.
                    </p>
                  </>
                )}
                {!rule.passes && (
                  <p className="pl-5 text-app-warning-text">
                    {severity === "block" ? "Still blocked" : "Blocked"}
                  </p>
                )}
                {!rule.passes && !locked && <p className="pl-5 text-app-fg-subtle">Change it</p>}
              </li>
            );
          })}
        </ul>
      </PanelSection>
    </>
  );
}
