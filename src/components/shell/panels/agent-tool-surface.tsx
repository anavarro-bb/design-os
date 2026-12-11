"use client";

import { usePathname } from "next/navigation";
import { CodeBlockCopyButton } from "@/components/ui/code-block";
import {
  agentEndpoints,
  argSignature,
  argValues,
  buildAgentTools,
  type AgentTool,
} from "@/lib/agent-tools";
import { PAGE_WIDTH, VIEWPORT_WIDTH, useCanvasView } from "@/lib/canvas-view";
import { LINT_RULES, useLintPolicy } from "@/lib/lint-policy";
import { COMPONENTS } from "@/lib/nav";
import { useSystem } from "@/lib/system-store";
import { PanelRow, PanelSection } from "./primitives";

/** One tool: its name, what it reads or writes, and the arguments it takes. */
function ToolRow({ tool }: { tool: AgentTool }) {
  const values = argValues(tool.args);
  return (
    <li className="grid gap-0.5 rounded-[var(--app-radius-md)] bg-app-surface-sunken p-2">
      <div className="flex items-baseline justify-between gap-2">
        <span className="min-w-0 truncate font-app-mono text-app-fg">{tool.name}</span>
        <span className="shrink-0 text-app-fg-subtle">{tool.effect}</span>
      </div>
      {tool.title && <p className="text-app-fg-muted">{tool.title}</p>}
      <p className="text-app-fg-subtle">{tool.target}</p>
      <p className="font-app-mono break-words text-app-fg-subtle" title={values || undefined}>
        {argSignature(tool.args)}
      </p>
      {tool.refusal && <p className="text-app-fg-muted">{tool.refusal}</p>}
    </li>
  );
}

/**
 * The Agent tab's other half: the tools an external agent calls against this
 * system, the canvas state it would be handed, and the URLs it reads. The
 * thread above it runs on parsed commands; this is the surface those commands
 * stand in for, and it is derived from the same modules (see agent-tools.ts).
 */
export function AgentToolSurface() {
  const { system, ready } = useSystem();
  const { policy } = useLintPolicy();
  const { view, viewport, zoom, fit, canvas } = useCanvasView();
  const pathname = usePathname() ?? "";

  // What a read resolves its id or slug from: the component this page names,
  // and only one the registry actually ships.
  const segment = pathname.startsWith("/components/") ? pathname.split("/")[2] : null;
  const componentSlug =
    segment && (COMPONENTS as readonly string[]).includes(segment) ? segment : null;

  // window.location is only safe to read on the render the store calls
  // hydrated, so the server's markup and the first client render match.
  const origin = ready ? window.location.origin : "";
  const viewportWidth = VIEWPORT_WIDTH[viewport];
  const warns = LINT_RULES.some((rule) => (policy.severity[rule.id] ?? "warn") === "warn");

  return (
    <>
      <PanelSection title="Tools">
        <p className="text-app-fg-muted">
          What an agent can call against this system, with the arguments each one takes.
        </p>
        <ul className="grid min-w-0 gap-[var(--app-row-gap)]">
          {buildAgentTools(system, { componentSlug }).map((tool) => (
            <ToolRow key={tool.name} tool={tool} />
          ))}
        </ul>
      </PanelSection>

      <PanelSection title="Agent capture">
        <p className="text-app-fg-muted">The preview canvas as the user sees it.</p>
        <PanelRow label="View">{view}</PanelRow>
        <PanelRow label="Viewport">
          {viewportWidth === null ? viewport : `${viewport} · ${viewportWidth}px`}
        </PanelRow>
        <PanelRow label="Zoom">{fit ? `Fit · ${PAGE_WIDTH}px page` : `${zoom}%`}</PanelRow>
        <PanelRow label="Background">{canvas}</PanelRow>
        <p className="text-app-fg-subtle">
          The canvas capture was empty. Continue from the tool results without the picture.
        </p>
      </PanelSection>

      <PanelSection title="Endpoints">
        {!origin ? (
          <p className="text-app-fg-subtle">Loading the endpoints…</p>
        ) : (
          <ul className="grid min-w-0 gap-[var(--app-row-gap)]">
            {agentEndpoints(system).map((endpoint) => {
              const url = `${origin}${endpoint.path}`;
              return (
                <li key={endpoint.path} className="flex min-w-0 items-start justify-between gap-1.5">
                  <div className="min-w-0">
                    {/* Wrapped, not ellipsized: two URLs here differ only in
                        their tail, so a truncated one cannot be told apart. */}
                    <p className="font-app-mono break-all text-app-fg">{url}</p>
                    <p className="text-app-fg-subtle">{endpoint.description}</p>
                    {endpoint.path === "/lint.json" && warns && (
                      <p className="text-app-fg-muted">Agents may ignore warnings</p>
                    )}
                  </div>
                  <CodeBlockCopyButton value={url} aria-label={`Copy ${endpoint.path} URL`} />
                </li>
              );
            })}
          </ul>
        )}
      </PanelSection>
    </>
  );
}
