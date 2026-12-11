"use client";

import {
  IconAlertTriangle, IconBrandFigma, IconCircleCheck, IconClock, IconComponents,
  IconFileText, IconPlugConnected,
} from "@tabler/icons-react";
import { useState } from "react";
import {
  CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockCopyButton, CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import { DocsPage, DocsSection } from "@/components/editor/docs-section";
import { systemInstallCommand } from "@/lib/agent-export";
import { useSystem } from "@/lib/system-store";

type ClientStatus = "synced" | "retrying" | "unreachable" | "registry-unreachable";

type ConnectedClient = { id: string; name: string; status: ClientStatus };

const SEED_CLIENTS: ConnectedClient[] = [
  { id: "claude-code", name: "Claude Code", status: "synced" },
  { id: "cursor", name: "Cursor", status: "retrying" },
  { id: "vs-code", name: "VS Code", status: "unreachable" },
  { id: "codex", name: "Codex", status: "synced" },
  { id: "claude", name: "Claude", status: "registry-unreachable" },
];

const STATUS_COPY: Record<ClientStatus, string> = {
  synced: "In sync",
  retrying: "Design OS keeps trying in the background.",
  unreachable: "Could not reach Design OS. Check your connection and try again.",
  "registry-unreachable": "Could not reach the registry.",
};

const STATUS_CLASS: Record<ClientStatus, string> = {
  synced: "bg-app-success-tint text-app-success-text",
  retrying: "bg-app-warning-tint text-app-warning-text",
  unreachable: "bg-app-danger-tint text-app-danger-text",
  "registry-unreachable": "bg-app-danger-tint text-app-danger-text",
};

/** A URL this clone serves, shown with its own copy button. */
function ResourceRow({ path, description }: { path: string; description: string }) {
  const url = `https://manager.local${path}`;
  return (
    <li className="flex items-center justify-between gap-3 rounded-[var(--app-radius-md)] border border-app-line bg-app-surface px-3 py-2">
      <div className="min-w-0">
        <p className="truncate font-app-mono text-app-fg">{path}</p>
        <p className="text-app-fg-subtle">{description}</p>
      </div>
      <CodeBlockCopyButton value={url} aria-label={`Copy ${path} URL`} />
    </li>
  );
}

export default function ConnectPage() {
  const { system } = useSystem();
  const [clients, setClients] = useState(SEED_CLIENTS);
  const [revoked, setRevoked] = useState<string[]>([]);

  // Local state only: there is no backend behind this page, so a revoke just
  // drops the row from this session's list.
  const revoke = (id: string, name: string) => {
    setClients((current) => current.filter((client) => client.id !== id));
    setRevoked((current) => [...current, name]);
  };

  const command = systemInstallCommand(system);

  return (
    <DocsPage>
      <DocsSection
        title="Connect"
        description="Connect Claude Code, Cursor, VS Code, Codex or Claude to your design systems, and see or revoke what is connected."
      >
        <p className="text-app-fg-muted">Bring your local systems into your account.</p>
      </DocsSection>

      <DocsSection
        title="Install"
        description="One command installs every token and component in this system, pinned to this version."
      >
        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>Copy install command</CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value={command} aria-label="Copy install command" />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent>{command}</CodeBlockContent>
        </CodeBlock>

        <ul className="grid gap-[var(--app-row-gap)]">
          <ResourceRow path="/registry.json" description="The shadcn registry manifest an agent installs from." />
          <ResourceRow path="/llms.txt" description="A plain-text brief of this system's tokens and rules, for an agent to read directly." />
        </ul>
      </DocsSection>

      <DocsSection
        title="Kit and UI SDK"
        description="UI SDK's framework-free helpers: dates, numbers, colours, text matching, gestures, shortcuts and overlays."
      >
        <ul className="grid gap-[var(--app-row-gap)]">
          <li className="flex items-center gap-3 rounded-[var(--app-radius-md)] border border-app-line bg-app-surface px-3 py-2">
            <IconComponents size={16} stroke={1.75} className="shrink-0 text-app-fg-subtle" />
            <span className="flex-1 text-app-fg">Kit and UI SDK</span>
          </li>
          <li className="flex items-center gap-3 rounded-[var(--app-radius-md)] border border-app-line bg-app-surface px-3 py-2">
            <IconBrandFigma size={16} stroke={1.75} className="shrink-0 text-app-fg-subtle" />
            <span className="flex-1 text-app-fg">Figma kit</span>
          </li>
        </ul>
        <p className="text-app-fg-subtle">
          The shadcn/ui commit this system&apos;s defaults are pinned to.
        </p>
      </DocsSection>

      <DocsSection
        title="Connected clients"
        description="See or revoke what is connected."
      >
        {clients.length === 0 ? (
          <p className="rounded-[var(--app-radius-lg)] border border-app-line bg-app-surface px-4 py-3 text-app-fg-muted">
            Nothing connected. Run the install command above from an agent to add one.
          </p>
        ) : (
          <ul className="divide-y divide-app-line overflow-hidden rounded-[var(--app-radius-lg)] border border-app-line bg-app-surface">
            {clients.map((client) => (
              <li key={client.id} className="flex items-center gap-3 px-4 py-2">
                <IconPlugConnected size={16} stroke={1.75} className="shrink-0 text-app-fg-subtle" />
                <span className="flex-1 text-app-fg">{client.name}</span>
                <span
                  className={`flex items-center gap-1 rounded-[var(--app-radius-chip)] px-2 py-0.5 ${STATUS_CLASS[client.status]}`}
                >
                  {client.status === "synced" ? (
                    <IconCircleCheck size={12} stroke={1.75} />
                  ) : client.status === "retrying" ? (
                    <IconClock size={12} stroke={1.75} />
                  ) : (
                    <IconAlertTriangle size={12} stroke={1.75} />
                  )}
                  {STATUS_COPY[client.status]}
                </span>
                <button
                  type="button"
                  onClick={() => revoke(client.id, client.name)}
                  className="h-7 shrink-0 rounded-[var(--app-radius-control)] border border-app-line px-2.5 text-app-fg hover:bg-app-surface-hover"
                >
                  Revoke
                </button>
              </li>
            ))}
          </ul>
        )}

        {clients.some((client) => client.status === "unreachable") && (
          <div className="grid gap-0.5">
            <p className="text-app-danger-text">Agent connection failed</p>
            <p className="text-app-fg-subtle">Remove Design OS from your agent and add it again.</p>
          </div>
        )}

        {revoked.length > 0 && (
          <ul className="grid gap-1">
            {revoked.map((name, index) => (
              <li key={`${name}-${index}`} className="flex items-start gap-2 text-app-fg-subtle">
                <IconFileText size={14} stroke={1.75} className="mt-0.5 shrink-0" />
                <span>
                  {name}: Design OS opened your own workspace. Edits made there after you lost
                  access were not saved.
                </span>
              </li>
            ))}
          </ul>
        )}
      </DocsSection>

      <p className="font-app-mono text-app-fg-subtle">{system.slug}</p>
    </DocsPage>
  );
}
