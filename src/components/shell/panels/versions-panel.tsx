"use client";

import { IconHistory } from "@tabler/icons-react";
import { format } from "date-fns";
import { useState } from "react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useVersions, type Version } from "@/lib/versions";
import { PanelSection } from "./primitives";

function VersionRow({
  version,
  onRestore,
}: {
  version: Version;
  onRestore: (id: string) => void;
}) {
  return (
    <li className="grid gap-1 rounded-[var(--app-radius-md)] bg-app-surface-sunken p-2">
      <div className="flex items-center gap-2">
        <IconHistory size={14} stroke={1.75} className="shrink-0 text-app-fg-subtle" />
        <span className="min-w-0 flex-1 truncate text-app-fg">{version.reason}</span>
      </div>
      <div className="flex items-center justify-between pl-[22px]">
        <span className="text-app-fg-muted">{format(version.keptAt, "MMM d, yyyy 'at' h:mm a")}</span>
        <AlertDialog>
          <AlertDialogTrigger
            render={
              <button
                type="button"
                className="rounded-[var(--app-radius-sm)] px-1.5 py-0.5 text-app-fg hover:bg-app-surface-hover"
              >
                Restore
              </button>
            }
          />
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Restore this version?</AlertDialogTitle>
              <AlertDialogDescription>
                This replaces the current design system with the one kept{" "}
                {format(version.keptAt, "MMM d, yyyy 'at' h:mm a")}. A version is kept before
                each agent&apos;s run of edits and before each restore, so this moment is saved
                first.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={() => onRestore(version.id)}>Restore</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </li>
  );
}

/** The History tab: local version history, matching the comments tab's shape. */
export function VersionsPanel() {
  const { list, ready, restore } = useVersions();
  const [restoreError, setRestoreError] = useState(false);

  const handleRestore = (id: string) => {
    setRestoreError(!restore(id));
  };

  return (
    <>
      <div className="px-[var(--app-section-pad-x)] pt-[var(--app-section-pad-y)]">
        <h2 className="font-[var(--app-weight-strong)] text-app-fg">View history</h2>
      </div>

      <PanelSection title="">
        <p className="text-app-fg-subtle">Versions are kept for systems saved to your account.</p>
        {restoreError && (
          <p role="alert" className="text-app-danger-text">
            That version could not be restored. Try again.
          </p>
        )}
      </PanelSection>

      <PanelSection title="">
        {!ready ? (
          <p className="text-app-fg-subtle">Loading versions…</p>
        ) : list.length === 0 ? (
          <p className="text-app-fg-subtle">No versions are kept yet.</p>
        ) : (
          <ul className="grid gap-2">
            {list.map((version) => (
              <VersionRow key={version.id} version={version} onRestore={handleRestore} />
            ))}
          </ul>
        )}
      </PanelSection>
    </>
  );
}
