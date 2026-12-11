"use client";

import {
  IconArrowsExchange, IconCircleCheck, IconCloudOff, IconGitMerge, IconLoader2,
  IconRefresh, IconSparkles, IconTrash,
} from "@tabler/icons-react";
import { useSyncStatus } from "@/lib/sync-status";

const CHIP_CLASS: Record<string, string> = {
  danger: "bg-app-danger-tint text-app-danger-text",
  warning: "bg-app-warning-tint text-app-warning-text",
  success: "bg-app-success-tint text-app-success-text",
  neutral: "bg-app-surface-sunken text-app-fg-muted",
};

const ICON_FOR: Record<string, typeof IconCloudOff> = {
  "local-only": IconCloudOff,
  "deleted-elsewhere": IconTrash,
  "opened-elsewhere": IconArrowsExchange,
  "changed-elsewhere": IconRefresh,
  "created-elsewhere": IconSparkles,
  "merged-elsewhere": IconGitMerge,
  "merge-failed": IconGitMerge,
};

const TONE_FOR: Record<string, keyof typeof CHIP_CLASS> = {
  "local-only": "danger",
  "deleted-elsewhere": "warning",
  "opened-elsewhere": "neutral",
  "changed-elsewhere": "neutral",
  "created-elsewhere": "neutral",
  "merged-elsewhere": "success",
  "merge-failed": "danger",
};

/** Save/sync status, next to the undo and redo buttons. Idle states (saved,
 *  saving) are an icon only; notices (local-only error, cross-tab events)
 *  show a short chip with the reference's full sentence as the title. */
export function SyncIndicator() {
  const status = useSyncStatus();

  if (status.kind === "saved") {
    return (
      <span
        title="Saved to this browser"
        aria-label="Saved to this browser"
        className="grid size-7 place-items-center text-app-fg-subtle"
      >
        <IconCircleCheck size={16} stroke={1.75} />
      </span>
    );
  }

  if (status.kind === "saving") {
    return (
      <span
        title="Saving"
        aria-label="Saving"
        className="grid size-7 place-items-center text-app-fg-subtle"
      >
        <IconLoader2 size={16} stroke={1.75} className="animate-spin" />
      </span>
    );
  }

  const Icon = ICON_FOR[status.kind];
  const title = "detail" in status ? `${status.message} ${status.detail}` : status.message;

  return (
    <span
      role="status"
      aria-live="polite"
      title={title}
      className={`flex items-center gap-1 rounded-[var(--app-radius-chip)] px-1.5 py-px text-app-ui-sm ${CHIP_CLASS[TONE_FOR[status.kind]]}`}
    >
      <Icon size={12} stroke={1.75} />
      {"label" in status ? status.label : status.message}
    </span>
  );
}
