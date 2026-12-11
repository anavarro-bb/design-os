import { IconCloudOff, IconFolderOff, IconLayoutGrid } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import {
  Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle,
} from "@/components/ui/empty";

type EmptyStateProps = { onAction?: () => void };

/** First-run state: no design system exists yet in this browser. `reason`
 *  distinguishes that from the stored workspace having failed to parse —
 *  "unreadable" is not the same claim as "there truly are none". */
export function NoSystemsEmpty({
  onAction,
  reason = "empty",
}: EmptyStateProps & { reason?: "empty" | "unreadable" }) {
  return (
    <Empty className="border-app-line">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-app-surface text-app-fg">
          <IconLayoutGrid size={20} stroke={1.75} />
        </EmptyMedia>
        <EmptyTitle className="text-app-fg">
          {reason === "unreadable" ? "Could not load your design systems." : "No design system yet"}
        </EmptyTitle>
        <EmptyDescription className="text-app-fg-muted">
          Create your first design system
        </EmptyDescription>
        <EmptyDescription className="text-app-fg-muted">
          Create your first system to start editing tokens, components and brand assets.
        </EmptyDescription>
        <EmptyDescription className="text-app-fg-muted">No system yet</EmptyDescription>
      </EmptyHeader>
      {onAction && (
        <EmptyContent>
          <Button onClick={onAction}>Start fresh</Button>
        </EmptyContent>
      )}
    </Empty>
  );
}

/** No system selected. `reason` covers why: genuinely none open, the active
 *  id no longer resolving, or the stored workspace being newer than this
 *  build can read. */
export function NoSystemOpenEmpty({
  onAction,
  reason = "empty",
}: EmptyStateProps & { reason?: "empty" | "newer-schema" }) {
  return (
    <Empty className="border-app-line">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-app-surface text-app-fg">
          <IconFolderOff size={20} stroke={1.75} />
        </EmptyMedia>
        <EmptyTitle className="text-app-fg">
          {reason === "newer-schema" ? "The file was written by a newer version of the app." : "No system open"}
        </EmptyTitle>
        <EmptyDescription className="text-app-fg-muted">No system is open.</EmptyDescription>
        <EmptyDescription className="text-app-fg-muted">
          No system open yet. Create one to edit it here.
        </EmptyDescription>
        <EmptyDescription className="text-app-fg-muted">No design system is open.</EmptyDescription>
      </EmptyHeader>
      {onAction && (
        <EmptyContent>
          <Button onClick={onAction}>Start fresh</Button>
        </EmptyContent>
      )}
    </Empty>
  );
}

/** Publish panel with no pending changes to ship. */
export function NothingToPublishEmpty({ onAction }: EmptyStateProps) {
  return (
    <Empty className="border-app-line">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-app-surface text-app-fg">
          <IconCloudOff size={20} stroke={1.75} />
        </EmptyMedia>
        <EmptyDescription className="text-app-fg-muted">
          Nothing to publish here
        </EmptyDescription>
      </EmptyHeader>
      {onAction && (
        <EmptyContent>
          <Button variant="outline" onClick={onAction}>
            Refresh
          </Button>
        </EmptyContent>
      )}
    </Empty>
  );
}

/** A system id in the URL that no longer resolves, or whose stored record
 *  (that one system's JSON) would not parse. */
export function NoSuchSystemEmpty({
  onAction,
  reason = "missing",
}: EmptyStateProps & { reason?: "missing" | "unreadable" }) {
  return (
    <Empty className="border-app-line">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-app-surface text-app-fg">
          <IconFolderOff size={20} stroke={1.75} />
        </EmptyMedia>
        <EmptyTitle className="text-app-fg">
          {reason === "unreadable" ? "Could not read this system" : "No such system here"}
        </EmptyTitle>
        <EmptyDescription className="text-app-fg-muted">
          Open one of your systems to comment on it.
        </EmptyDescription>
      </EmptyHeader>
      {onAction && (
        <EmptyContent>
          <Button onClick={onAction}>Open system</Button>
        </EmptyContent>
      )}
    </Empty>
  );
}

/** A ProBlocks group this system carries nothing for. */
export function NoBlocksEmpty() {
  return (
    <Empty className="border-app-line">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-app-surface text-app-fg">
          <IconLayoutGrid size={20} stroke={1.75} />
        </EmptyMedia>
        <EmptyTitle className="text-app-fg">This system has no ProBlocks.</EmptyTitle>
        <EmptyDescription className="text-app-fg-muted">No blocks in this system.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}
