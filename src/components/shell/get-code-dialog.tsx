"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockCopyButton, CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { hasPaidSeat, useAccount } from "@/lib/account-store";
import { installCommand, registryJson } from "@/lib/registry-export";
import { useSystem } from "@/lib/system-store";
import { encode } from "@/lib/system-token";

/** The reference's Get code dialog: an install command plus the registry item. */
export function GetCodeDialog() {
  const { system, ready } = useSystem();
  const { account } = useAccount();
  const [open, setOpen] = useState(false);
  const [published, setPublished] = useState(false);
  const command = installCommand(system);
  const json = registryJson(system);

  // The one install command above always 404s (it names the static
  // /registry.json, which only ever serves DEFAULT_SYSTEM). This one points
  // at /registry/<token>, which decodes the token back into exactly this
  // edited system and serves its registry — no publish step, never stale.
  const liveRegistryUrl = `${typeof window === "undefined" ? "" : window.location.origin}/registry/${encode(system)}`;
  const liveInstallCommand = `pnpm dlx shadcn@latest add ${liveRegistryUrl}`;

  // Why publishing can be blocked, checked in the reference's own order: a
  // session first, then the team's plan, then the session's role in it.
  const role = account.team?.seats.find((seat) => seat.id === "owner")?.role ?? "owner";
  const teamUnpaid = !!account.team && !hasPaidSeat(account.team);
  const publishBlocked = !account.signedIn
    ? "Publishing needs a signed-in session."
    : teamUnpaid
      ? "This team's plan is not paid, so sharing is paused until it is renewed."
      : role === "viewer"
        ? "Your role in this team does not let you publish. Ask an editor, an admin or the owner."
        : null;

  // The only "publish" this clone can honestly do: record the registry item
  // in this browser's own localStorage, under its registry address. There is
  // no server to serve it from, so the install command above still 404s —
  // this just gives the slug a real local record to keep writing updates to.
  const handlePublish = () => {
    try {
      window.localStorage.setItem(`manager:registry:${system.slug}`, json);
      setPublished(true);
    } catch {
      setPublished(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <button
            type="button"
            disabled={!ready}
            className="h-7 rounded-[var(--app-radius-control)] bg-app-accent px-2.5 font-[var(--app-weight-strong)] text-app-accent-contrast hover:bg-app-accent-hover disabled:opacity-60"
          >
            Get code
          </button>
        }
      />
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Get code</DialogTitle>
          <DialogDescription>
            Get code gives you one command that installs your whole system.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="install">
          <TabsList>
            <TabsTrigger value="install">Install</TabsTrigger>
            <TabsTrigger value="registry">Registry item</TabsTrigger>
          </TabsList>

          <TabsContent value="install" className="pt-3">
            <CodeBlock>
              <CodeBlockHeader>
                <CodeBlockTitle>Copy install command</CodeBlockTitle>
                <CodeBlockActions>
                  <CodeBlockCopyButton value={command} aria-label="Copy install command" />
                </CodeBlockActions>
              </CodeBlockHeader>
              <CodeBlockContent>{command}</CodeBlockContent>
            </CodeBlock>
            <p className="mt-2 text-muted-foreground text-sm">
              No component compiler was supplied, so this export carries tokens only.
            </p>

            <CodeBlock className="mt-3">
              <CodeBlockHeader>
                <CodeBlockTitle>Install what you&apos;re editing right now</CodeBlockTitle>
                <CodeBlockActions>
                  <CodeBlockCopyButton value={liveInstallCommand} aria-label="Copy live install command" />
                </CodeBlockActions>
              </CodeBlockHeader>
              <CodeBlockContent>{liveInstallCommand}</CodeBlockContent>
            </CodeBlock>
            <p className="mt-2 text-muted-foreground text-sm">
              The token in that URL carries this system&apos;s state, so it installs your actual
              edits with no publish step — unlike the command above, it never 404s.
            </p>
          </TabsContent>

          <TabsContent value="registry" className="pt-3">
            {!account.signedIn ? (
              <p className="text-muted-foreground text-sm">
                Reading the registry needs a signed-in session.
              </p>
            ) : (
              <>
                {teamUnpaid && (
                  <p className="mb-2 text-muted-foreground text-sm">
                    This team&apos;s plan is not paid, so its registries are read-only until it is
                    renewed.
                  </p>
                )}
                <CodeBlock>
                  <CodeBlockHeader>
                    <CodeBlockTitle>{system.slug}.json</CodeBlockTitle>
                    <CodeBlockActions>
                      <CodeBlockCopyButton value={json} aria-label="Copy command" />
                    </CodeBlockActions>
                  </CodeBlockHeader>
                  <CodeBlockContent lineNumbers className="max-h-80">
                    {json}
                  </CodeBlockContent>
                </CodeBlock>
                <p className="mt-2 text-muted-foreground text-sm">
                  Its registry keeps its address, so projects that installed it keep getting
                  updates.
                </p>
              </>
            )}
          </TabsContent>
        </Tabs>

        <p className="text-muted-foreground text-sm">
          {publishBlocked ?? "Not published yet. Publish to get an install command."}
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            disabled={!!publishBlocked}
            title={!account.signedIn ? "Sign in first" : undefined}
            onClick={handlePublish}
          >
            Publish this version to the local registry
          </Button>
          {published && (
            <p className="text-muted-foreground text-sm">Published in this browser.</p>
          )}
        </div>
        <Button variant="outline" onClick={() => setOpen(false)}>
          Close
        </Button>
      </DialogContent>
    </Dialog>
  );
}
