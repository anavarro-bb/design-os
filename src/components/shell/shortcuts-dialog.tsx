"use client";

import { useEffect, useState } from "react";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { Kbd, KbdGroup } from "@/components/ui/kbd";

type Shortcut = { keys: string[]; label: string; detail?: string };

/** "Press [?] to see every keyboard shortcut." The reference groups them and
 *  says where each group applies. */
const GROUPS: { title: string; detail: string; shortcuts: Shortcut[] }[] = [
  {
    title: "Everywhere",
    detail: "These work anywhere in the app, including inside the preview.",
    shortcuts: [
      {
        keys: ["⌘", "K"],
        label: "Open command menu",
        detail: "Every page, every component, and the actions of the page you are on.",
      },
      { keys: ["D"], label: "Light / dark theme" },
      { keys: ["C"], label: "Then click anything on the canvas to leave a comment" },
      { keys: ["Esc"], label: "Leave comment mode" },
      { keys: ["?"], label: "See every keyboard shortcut" },
    ],
  },
  {
    title: "Navigate",
    detail: "Overview, the token pages and a component's page fill this column.",
    shortcuts: [
      { keys: ["G", "O"], label: "Go to Overview" },
      { keys: ["G", "C"], label: "Go to Color" },
      { keys: ["G", "R"], label: "Go to Radius" },
      { keys: ["G", "B"], label: "Go to Button" },
    ],
  },
  {
    title: "Inspector tab",
    detail: "Inspector tabs. Each key opens its tab on any page whose strip shows it.",
    shortcuts: [
      { keys: ["1"], label: "Style tab" },
      { keys: ["2"], label: "Agent tab" },
      { keys: ["3"], label: "Utilities tab" },
      { keys: ["4"], label: "Lint tab" },
    ],
  },
  {
    title: "Canvas",
    detail: "Canvas zoom. Scroll, Space-drag or middle-drag pans.",
    shortcuts: [
      {
        keys: ["⌘", "+"],
        label: "Zoom in",
        detail: "To the next step. Pinch or ⌘-scroll zooms toward the pointer.",
      },
      { keys: ["⌘", "−"], label: "Zoom out", detail: "To the step below." },
      { keys: ["⌘", "0"], label: "Zoom to 100%" },
      { keys: ["⌘", "1"], label: "Zoom to fit" },
    ],
  },
  {
    title: "Undo",
    detail: "Works from inside the preview too.",
    shortcuts: [
      { keys: ["⌘", "Z"], label: "Undo" },
      {
        keys: ["⇧", "⌘", "Z"],
        label: "Redo",
        detail: "Replays the command you just took back.",
      },
    ],
  },
];

export function ShortcutsDialog() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      if (target?.isContentEditable) return;
      if (event.key === "?") {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Keyboard shortcuts</DialogTitle>
          <DialogDescription>Every edit is a command, so every edit is undoable.</DialogDescription>
        </DialogHeader>
        <div className="grid max-h-[60vh] gap-4 overflow-y-auto">
          {GROUPS.map((group) => (
            <section key={group.title}>
              <h3 className="font-medium text-app-fg">{group.title}</h3>
              <p className="text-app-fg-subtle">{group.detail}</p>
              <ul className="mt-1 divide-y divide-app-line-subtle">
                {group.shortcuts.map((shortcut) => (
                  <li
                    key={shortcut.label}
                    className="flex items-center justify-between gap-4 py-2"
                  >
                    <span className="min-w-0">
                      <span className="block text-app-fg">{shortcut.label}</span>
                      {shortcut.detail && (
                        <span className="block text-app-fg-subtle">{shortcut.detail}</span>
                      )}
                    </span>
                    <KbdGroup>
                      {shortcut.keys.map((key) => (
                        <Kbd key={key}>{key}</Kbd>
                      ))}
                    </KbdGroup>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
