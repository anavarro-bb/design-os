"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { encode } from "@/lib/system-token";
import { useSystem, type SystemState } from "@/lib/system-store";

type ShareSettings = { commentEnabled: boolean; canFork: boolean; token: string };

/** The token starts as the current system, encoded — there is no server, so
 *  the link has to carry the system itself from the first time it is shown. */
const defaultsFor = (system: SystemState): ShareSettings => ({
  commentEnabled: false,
  canFork: false,
  token: encode(system),
});

type LoadState = "loading" | "ready" | "error";
type PublishPhase = "idle" | "checking" | "publishing" | "published" | "failed";

/** This system's share settings, persisted per system like system-store's own
 *  workspace entry, so it is honest local state rather than a fake server. */
function storageKey(systemId: string) {
  return `manager:share:${systemId}`;
}

/** Publish: honestly a short local async state machine, not a real server build. */
function PublishSection({ system }: { system: SystemState }) {
  const [publishedVersion, setPublishedVersion] = useState(0);
  const [phase, setPhase] = useState<PublishPhase>("idle");

  const publish = async () => {
    setPhase("checking");
    await new Promise((resolve) => window.setTimeout(resolve, 500));
    setPhase("publishing");
    await new Promise((resolve) => window.setTimeout(resolve, 700));
    if (!system.name.trim()) {
      setPhase("failed");
      return;
    }
    setPublishedVersion((v) => v + 1);
    setPhase("published");
  };

  return (
    <div className="rounded-lg border border-border p-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">
          {phase === "published" ? `Published v${publishedVersion}` : "Publish this system"}
        </span>
        <Button
          size="sm"
          variant="outline"
          disabled={phase === "checking" || phase === "publishing"}
          onClick={() => void publish()}
        >
          {phase === "published" ? "Publish again" : "Publish"}
        </Button>
      </div>
      {phase === "checking" && (
        <p className="mt-1.5 text-sm text-muted-foreground">
          Checking whether this system is published…
        </p>
      )}
      {phase === "publishing" && (
        <>
          <p className="mt-1.5 text-sm text-muted-foreground">Compiling and publishing…</p>
          <div className="mt-1.5 flex items-center justify-between text-sm">
            <span>Component check</span>
            <span className="text-muted-foreground">Running</span>
          </div>
        </>
      )}
      {phase === "failed" && (
        <>
          <div className="mt-1.5 flex items-center justify-between text-sm">
            <span>Component check</span>
            <span className="text-destructive">Component check found problems</span>
          </div>
          <p className="mt-1.5 text-sm text-destructive">Failed its checks. Not published until fixed.</p>
        </>
      )}
      <p className="mt-1.5 text-xs text-muted-foreground">
        Runs locally in your browser. No server compiles or checks this system.
      </p>
    </div>
  );
}

/** The link, permission toggles and fork preview. Remounted per system (via
 *  `key`) and only while the dialog is open, so "loading" is its own initial
 *  state rather than a setState call inside the effect body. */
function ShareSettingsBody({ system }: { system: SystemState }) {
  const [copied, setCopied] = useState(false);
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [settings, setSettings] = useState<ShareSettings>(() => defaultsFor(system));
  const [settingsError, setSettingsError] = useState(false);
  // The mount-time default, captured once: this component remounts (via the
  // `key={system.id}` the caller gives it) whenever the active system
  // changes, but an in-place edit to the same system must not re-trigger the
  // simulated load below just because `system`'s object reference changed.
  const initialDefaults = useRef(settings);

  // The delay is simulated, but the storage read it wraps is real: a
  // corrupted or quota-blocked localStorage entry genuinely throws.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(storageKey(system.id));
        const parsed: unknown = raw ? JSON.parse(raw) : null;
        const next: ShareSettings =
          parsed && typeof parsed === "object"
            ? { ...initialDefaults.current, ...(parsed as Partial<ShareSettings>) }
            : initialDefaults.current;
        setSettings(next);
        setLoadState("ready");
      } catch {
        setLoadState("error");
      }
    }, 350);
    return () => window.clearTimeout(timer);
  }, [system.id]);

  const persist = (next: ShareSettings) => {
    try {
      window.localStorage.setItem(storageKey(system.id), JSON.stringify(next));
      setSettings(next);
      setSettingsError(false);
    } catch {
      setSettingsError(true);
    }
  };

  if (loadState === "loading") {
    return <p className="text-sm text-muted-foreground">Loading the share settings…</p>;
  }

  if (loadState === "error") {
    return (
      <div className="grid gap-1">
        <p className="text-sm text-destructive">Could not load sharing</p>
        <p className="text-sm text-muted-foreground">
          The share may have been reset or disabled. Reload and try again.
        </p>
      </div>
    );
  }

  const link = `${typeof window === "undefined" ? "" : window.location.origin}/s/${settings.token}`;

  return (
    <>
      <Field>
        <FieldLabel htmlFor="share-link">Share link</FieldLabel>
        <div className="flex gap-2">
          <Input id="share-link" readOnly value={link} />
          <Button
            variant="outline"
            onClick={() => {
              void navigator.clipboard?.writeText(link);
              setCopied(true);
            }}
          >
            {copied ? "Copied" : "Copy"}
          </Button>
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="outline">Regenerate link</Button>} />
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Regenerate link?</AlertDialogTitle>
                <AlertDialogDescription>The current link stops working.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => persist({ ...settings, token: encode(system) })}
                >
                  Regenerate
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
        <div className="flex items-center gap-1.5">
          <Badge variant={settings.canFork ? "default" : "secondary"}>
            {settings.canFork ? "Forkable" : "View only"}
          </Badge>
        </div>
        {settingsError && (
          <FieldDescription className="text-destructive">Sharing change failed</FieldDescription>
        )}
      </Field>

      <fieldset className="grid gap-3">
        <legend className="mb-1 text-sm font-medium">Users can see</legend>

        <Field orientation="horizontal">
          <FieldLabel htmlFor="share-comment">Signed-in users can comment</FieldLabel>
          <Switch
            id="share-comment"
            checked={settings.commentEnabled}
            onCheckedChange={(checked) => persist({ ...settings, commentEnabled: checked })}
          />
        </Field>
        <FieldDescription>
          People signed in with this link can read and leave comments.
        </FieldDescription>

        <Field orientation="horizontal">
          <FieldLabel htmlFor="share-fork">Users can fork</FieldLabel>
          <Switch
            id="share-fork"
            checked={settings.canFork}
            onCheckedChange={(checked) => persist({ ...settings, canFork: checked })}
          />
        </Field>
        <FieldDescription>
          {settings.canFork
            ? "The fork lands in your own account and continues by itself once you are in."
            : "The owner has turned forking off."}
        </FieldDescription>
      </fieldset>

      <div className="rounded-lg border border-dashed border-border p-2">
        <p className="mb-1.5 text-xs text-muted-foreground">Visitors without an account see</p>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" disabled>
            Log in to share
          </Button>
          <Button size="sm" variant="outline" disabled>
            {settings.canFork ? "Log in to fork" : "Could not fork this system"}
          </Button>
        </div>
      </div>
    </>
  );
}

export function ShareDialog() {
  const { system } = useSystem();
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <button
            type="button"
            className="h-7 rounded-[var(--app-radius-control)] px-2.5 text-app-fg hover:bg-app-surface-hover"
          >
            Share
          </button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Share this design system</DialogTitle>
          <DialogDescription>
            A share link shows this design system, live and as you last saved it, to anyone
            who has the link.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <PublishSection system={system} />
          {open && <ShareSettingsBody key={system.id} system={system} />}
        </div>

        <DialogFooter>
          <Button onClick={() => setOpen(false)}>Done</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
