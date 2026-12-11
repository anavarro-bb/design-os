"use client";

import { IconMessageCircle, IconRotate, IconRotateClockwise } from "@tabler/icons-react";
import { Brush } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useSystem } from "@/lib/system-store";
import { useCommentMode } from "@/lib/comment-mode";
import {
  Popover, PopoverContent, PopoverTrigger,
} from "@/components/ui/popover";
import { AccountMenu } from "./account-menu";
import { CommentsPanel } from "./panels/comments-panel";
import { GetCodeDialog } from "./get-code-dialog";
import { ShareDialog } from "./share-dialog";
import { SyncIndicator } from "./sync-indicator";
import { SystemsMenu } from "./systems-menu";
import { ThemeToggle } from "./theme-toggle";

const SHORTCUT_TITLE = "Undo with [⌘] [Z], redo with [⇧] [⌘] [Z].";

export function TopBar() {
  const { undo, redo, canUndo, canRedo } = useSystem();
  const { active: commenting } = useCommentMode();
  // Set when the last undo/redo click did nothing, so its reason shows
  // instead of the plain shortcut hint until the next attempt.
  const [lastReason, setLastReason] = useState<string | null>(null);

  const runUndo = useCallback(() => {
    const result = undo();
    setLastReason(result.ok ? null : result.reason);
  }, [undo]);

  const runRedo = useCallback(() => {
    const result = redo();
    setLastReason(result.ok ? null : result.reason);
  }, [redo]);

  // Undo and redo answer to the platform shortcuts as well as the buttons.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "z") return;
      event.preventDefault();
      if (event.shiftKey) runRedo();
      else runUndo();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [runUndo, runRedo]);

  return (
    <header className="flex h-[var(--app-tabs-h)] shrink-0 items-center justify-between border-b border-app-line bg-app-surface px-3">
      <div className="flex items-center gap-2">
        {/* Same mark as src/app/icon.svg: a white brush on black in both themes. */}
        <span
          aria-hidden
          className="grid size-[18px] place-items-center rounded-[var(--app-radius-sm)] bg-black text-white"
        >
          <Brush size={11} strokeWidth={2.25} />
        </span>
        <span className="font-[var(--app-weight-strong)] text-app-fg">Design OS</span>
      </div>

      <div className="flex items-center gap-1">
        <SystemsMenu />
        <button
          type="button"
          aria-label="Undo"
          title={lastReason ?? SHORTCUT_TITLE}
          onClick={runUndo}
          disabled={!canUndo}
          className="grid size-7 place-items-center rounded-[var(--app-radius-md)] text-app-fg-subtle hover:bg-app-surface-hover hover:text-app-fg disabled:opacity-40 disabled:hover:bg-transparent"
        >
          <IconRotate size={16} stroke={1.75} />
        </button>
        <button
          type="button"
          aria-label="Redo"
          title={lastReason ?? SHORTCUT_TITLE}
          onClick={runRedo}
          disabled={!canRedo}
          className="grid size-7 place-items-center rounded-[var(--app-radius-md)] text-app-fg-subtle hover:bg-app-surface-hover hover:text-app-fg disabled:opacity-40 disabled:hover:bg-transparent"
        >
          <IconRotateClockwise size={16} stroke={1.75} />
        </button>
        <SyncIndicator />
        {lastReason && (
          <span role="status" className="text-app-ui-sm text-app-fg-subtle">
            {lastReason}
          </span>
        )}
      </div>

      <div className="flex items-center gap-1">
        <Popover>
          <PopoverTrigger
            render={
              <button
                type="button"
                aria-label="Comments"
                aria-pressed={commenting}
                className={`grid size-7 place-items-center rounded-[var(--app-radius-md)] ${
                  commenting
                    ? "bg-app-accent text-app-accent-contrast"
                    : "text-app-fg-subtle hover:bg-app-surface-hover hover:text-app-fg"
                }`}
              >
                <IconMessageCircle size={16} stroke={1.75} />
              </button>
            }
          />
          <PopoverContent align="end" className="w-80 p-0">
            <CommentsPanel />
          </PopoverContent>
        </Popover>
        <ShareDialog />
        <GetCodeDialog />
        <AccountMenu />
        {/* The theme control now lives in the account menu, as the reference
            shows it; this keeps the [D] shortcut's listener mounted without
            a second visible button in the bar. */}
        <div className="hidden">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
