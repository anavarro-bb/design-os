"use client";

import {
  IconCheck, IconChevronDown, IconCode, IconCopy, IconHistory, IconPlus, IconSettings,
  IconTrash,
} from "@tabler/icons-react";
import { useState } from "react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { VersionsPanel } from "./panels/versions-panel";
import { hasPaidSeat, useAccount } from "@/lib/account-store";
import { reviewCss, reviewIsEmpty, type CssReview } from "@/lib/css-import";
import { useSystem } from "@/lib/system-store";

type OpenDialog = "new" | "preset" | "manage" | "workspace" | "history" | null;

export function SystemsMenu() {
  const {
    system, systems, selectSystem, createSystem, duplicateSystem, deleteSystem, update,
    loadIssue, ready,
  } = useSystem();
  const [dialog, setDialog] = useState<OpenDialog>(null);
  const [systemFilter, setSystemFilter] = useState("");
  const [workspaceFilter, setWorkspaceFilter] = useState("");
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);
  const { account } = useAccount();
  const role = account.team?.seats.find((seat) => seat.id === "owner")?.role ?? "owner";
  const canDelete = role === "owner" || role === "admin";
  // A team with no paid seat freezes its systems in place, independent of role.
  const teamUnpaid = !!account.team && !hasPaidSeat(account.team);

  const shownSystems = systems.filter((item) =>
    item.name.toLowerCase().includes(systemFilter.trim().toLowerCase()),
  );
  // One workspace exists in this clone: there is no account to hold others.
  const workspaces = ["Personal"].filter((workspace) =>
    workspace.toLowerCase().includes(workspaceFilter.trim().toLowerCase()),
  );
  const [name, setName] = useState("");
  const [preset, setPreset] = useState("");
  const [css, setCss] = useState("");
  const [review, setReview] = useState<CssReview | null>(null);
  const [createFailed, setCreateFailed] = useState(false);
  const [importFailed, setImportFailed] = useState(false);
  const [presetResult, setPresetResult] = useState<"created" | "failed" | null>(null);

  const close = () => {
    setDialog(null);
    setName("");
    setPreset("");
    setCss("");
    setReview(null);
    setCreateFailed(false);
    setImportFailed(false);
    setPresetResult(null);
  };

  const createFromCss = () => {
    if (!review) return;
    const id = createSystem(name.trim() || "Untitled system");
    if (!id) {
      setImportFailed(true);
      return;
    }
    try {
      update({
        light: review.light,
        dark: review.dark,
        ...(review.radius !== undefined ? { radius: review.radius } : {}),
        ...(review.spacing !== undefined ? { spacing: review.spacing } : {}),
        ...(review.tracking !== undefined ? { tracking: review.tracking } : {}),
      });
    } catch {
      setImportFailed(true);
      return;
    }
    close();
  };

  // Trigger label while the workspace is being hydrated, or when it loaded
  // in a way this build cannot safely use.
  const triggerLabel = !ready
    ? "Loading your systems."
    : loadIssue?.kind === "unreadable"
      ? "Could not load your systems"
      : loadIssue?.kind === "missing-active"
        ? "Could not read this system"
        : system.name;

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <button
              type="button"
              aria-label="Design system"
              className="flex h-7 items-center gap-1 rounded-[var(--app-radius-md)] px-2 font-[var(--app-weight-strong)] text-app-fg hover:bg-app-surface-hover"
            >
              {triggerLabel}
              <IconChevronDown size={14} stroke={2} className="text-app-fg-subtle" />
            </button>
          }
        />
        <DropdownMenuContent align="start" className="w-56">
          <DropdownMenuItem disabled>This workspace</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setDialog("workspace")}>
            Switch workspace
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          {systems.map((item) => (
            <DropdownMenuItem key={item.id} onClick={() => selectSystem(item.id)}>
              {item.id === system.id ? (
                <IconCheck size={16} stroke={1.75} />
              ) : (
                <span className="size-4" />
              )}
              {item.name}
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setDialog("new")}>
            <IconPlus size={16} stroke={1.75} />
            New system&hellip;
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setDialog("preset")}>
            <IconCode size={16} stroke={1.75} />
            Import preset&hellip;
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setDialog("preset")}>
            <IconCode size={16} stroke={1.75} />
            New system from a preset code&hellip;
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => duplicateSystem()}>
            <IconCopy size={16} stroke={1.75} />
            Duplicate system
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setDialog("history")}>
            <IconHistory size={16} stroke={1.75} />
            View history
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setDialog("manage")}>
            <IconSettings size={16} stroke={1.75} />
            Manage systems&hellip;
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={dialog === "new"} onOpenChange={(open) => !open && close()}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>New design system</DialogTitle>
            <DialogDescription>
              Pick a starting point. Everything here is editable afterwards.
            </DialogDescription>
          </DialogHeader>

          <Field>
            <FieldLabel htmlFor="new-system-name">Name</FieldLabel>
            <Input
              id="new-system-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Untitled system"
            />
          </Field>

          <Tabs defaultValue="blank">
            <FieldLabel>Starting point</FieldLabel>
            <TabsList>
              <TabsTrigger value="blank">Blank</TabsTrigger>
              <TabsTrigger value="css">From globals.css</TabsTrigger>
            </TabsList>

            <TabsContent value="blank" className="pt-3 space-y-3">
              {teamUnpaid && (
                <p className="text-muted-foreground text-sm">
                  This team&apos;s plan is not paid, so no system can be created here until it is
                  renewed.
                </p>
              )}
              {createFailed && (
                <p role="alert" className="text-app-danger-text">
                  The system could not be created. Reload and try again.
                </p>
              )}
              <DialogFooter>
                <DialogClose render={<Button variant="outline">Cancel</Button>} />
                <Button
                  disabled={teamUnpaid}
                  onClick={() => {
                    const id = createSystem(name.trim() || "Untitled system");
                    if (id) close();
                    else setCreateFailed(true);
                  }}
                >
                  Create system
                </Button>
              </DialogFooter>
            </TabsContent>

            <TabsContent value="css" className="space-y-3 pt-3">
              <Field>
                <FieldLabel htmlFor="import-css">globals.css</FieldLabel>
                <Textarea
                  id="import-css"
                  value={css}
                  onChange={(event) => {
                    setCss(event.target.value);
                    setReview(null);
                  }}
                  rows={6}
                  className="font-mono"
                  placeholder=":root { --background: oklch(1 0 0); ... }"
                />
                <FieldDescription>
                  Paste your project&apos;s globals.css. Design OS reads its theme and shows a
                  review before anything is created.
                </FieldDescription>
              </Field>

              {review && (
                <div className="rounded-lg border p-3 text-sm">
                  {reviewIsEmpty(review) ? (
                    <p className="text-muted-foreground">
                      No theme found in that CSS. Check it has a :root block.
                    </p>
                  ) : (
                    <ul className="grid gap-1">
                      <li>{Object.keys(review.light).length} light tokens</li>
                      <li>{Object.keys(review.dark).length} dark tokens</li>
                      <li>
                        {review.radius !== undefined ? `radius ${review.radius}rem` : "no radius"}
                        {review.spacing !== undefined ? ` · spacing ${review.spacing}rem` : ""}
                      </li>
                      <li className="text-muted-foreground">
                        {review.ignored} declarations ignored as non-theme
                      </li>
                    </ul>
                  )}
                </div>
              )}

              <p className="text-muted-foreground text-sm">
                Pasted CSS becomes a system in Personal. Move it to a team once you apply the
                review.
              </p>
              {!account.signedIn && (
                <p className="text-muted-foreground text-sm">Log in to import CSS.</p>
              )}
              {importFailed && (
                <p role="alert" className="text-app-danger-text">
                  The import did not finish. Try again.
                </p>
              )}

              <DialogFooter>
                <DialogClose render={<Button variant="outline">Cancel</Button>} />
                {review && !reviewIsEmpty(review) ? (
                  <Button onClick={createFromCss}>Apply the review</Button>
                ) : (
                  <Button disabled={!css.trim()} onClick={() => setReview(reviewCss(css))}>
                    Review import
                  </Button>
                )}
              </DialogFooter>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      <Dialog open={dialog === "preset"} onOpenChange={(open) => !open && close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New system from a preset code</DialogTitle>
            <DialogDescription>Paste a preset code from ui.shadcn.com/create.</DialogDescription>
          </DialogHeader>
          <Field>
            <FieldLabel htmlFor="preset-code">Preset code</FieldLabel>
            <Input
              id="preset-code"
              value={preset}
              onChange={(event) => setPreset(event.target.value)}
              placeholder="v1_..."
              className="font-mono"
            />
            <FieldDescription>
              Preset codes are forward-incompatible by design: the version letter is the first
              character.
            </FieldDescription>
          </Field>
          {presetResult === "created" && (
            <p className="text-muted-foreground text-sm">
              The system was created, but the preset could not be applied. Import it again from
              the Style page.
            </p>
          )}
          {presetResult === "failed" && (
            <p role="alert" className="text-app-danger-text text-sm">
              The system could not be created. Reload and try again.
            </p>
          )}
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            {presetResult ? (
              <Button onClick={close}>Done</Button>
            ) : (
              <Button
                disabled={!preset.trim()}
                onClick={() => {
                  const id = createSystem(`Preset ${preset.trim().slice(0, 6)}`, {
                    presetCode: preset.trim(),
                  });
                  setPresetResult(id ? "created" : "failed");
                }}
              >
                Import
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={dialog === "manage"} onOpenChange={(open) => !open && close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Manage systems</DialogTitle>
            <DialogDescription>
              What the exported registry publishes under, one row per system.
            </DialogDescription>
          </DialogHeader>
          <Input
            value={systemFilter}
            onChange={(event) => setSystemFilter(event.target.value)}
            aria-label="Filter systems"
            placeholder="Filter systems"
          />
          <p className="text-muted-foreground text-sm">
            A duplicate starts with its own publish history and none of this one&apos;s undo stack.
          </p>
          {teamUnpaid && (
            <p className="text-muted-foreground text-sm">
              The system was not deleted: this team&apos;s plan is not paid, so its systems stay
              as they are until it is renewed.
            </p>
          )}
          {!canDelete && !teamUnpaid && (
            <p className="text-muted-foreground text-sm">
              {account.team
                ? "The system was not deleted: only admins and the owner delete systems in this team."
                : "Your role in this team does not allow that."}
            </p>
          )}
          {shownSystems.length === 0 && <p className="text-muted-foreground text-sm">No systems match</p>}
          <ul className="divide-y rounded-lg border">
            {shownSystems.map((item) => (
              <li key={item.id} className="flex items-center gap-3 px-3 py-2 text-sm">
                <span className="min-w-0 flex-1 truncate font-medium">{item.name}</span>
                <span className="text-muted-foreground font-mono text-xs">{item.slug}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Delete ${item.name}`}
                  disabled={systems.length === 1 || !canDelete || teamUnpaid}
                  onClick={() => setPendingDelete(item.id)}
                >
                  <IconTrash size={16} stroke={1.75} />
                </Button>
              </li>
            ))}
          </ul>
          <DialogFooter>
            <Button onClick={close}>Done</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={dialog === "history"} onOpenChange={(open) => !open && close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>View history</DialogTitle>
            <DialogDescription>
              A version is kept before each agent&apos;s run of edits and before each restore.
            </DialogDescription>
          </DialogHeader>
          <VersionsPanel />
        </DialogContent>
      </Dialog>

      <Dialog open={dialog === "workspace"} onOpenChange={(open) => !open && close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Switch workspace</DialogTitle>
            <DialogDescription>
              Viewers open and install a team&apos;s systems. Switch workspace to work on your own.
            </DialogDescription>
          </DialogHeader>
          <Input
            value={workspaceFilter}
            onChange={(event) => setWorkspaceFilter(event.target.value)}
            aria-label="Search workspaces"
            placeholder="Search workspaces"
          />
          {/* The list is the whole set until the search box narrows it. */}
          <p className="text-muted-foreground text-xs">
            {workspaceFilter.trim() ? "Results" : "Workspaces"}
          </p>
          <ul className="divide-y rounded-lg border">
            {workspaces.length === 0 ? (
              <li className="text-muted-foreground px-3 py-2 text-sm">No workspaces match</li>
            ) : (
              workspaces.map((workspace) => (
                <li key={workspace} className="flex items-center gap-3 px-3 py-2 text-sm">
                  <span className="min-w-0 flex-1 truncate">{workspace}</span>
                  {workspace === "Personal" && (
                    <span className="text-muted-foreground text-xs">This workspace</span>
                  )}
                </li>
              ))
            )}
          </ul>
          <p className="text-muted-foreground text-sm">
            These live only in this browser right now. Importing uploads them to your account so
            they follow you across devices.
          </p>
          <DialogFooter>
            <Button onClick={close}>Done</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={pendingDelete !== null}
        onOpenChange={(open) => !open && setPendingDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this design system?</AlertDialogTitle>
            <AlertDialogDescription>
              Only you can open it there. The team&apos;s members lose access to it. This cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (pendingDelete) deleteSystem(pendingDelete);
                setPendingDelete(null);
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
