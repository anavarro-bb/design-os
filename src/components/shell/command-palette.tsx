"use client";

import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList,
  CommandSeparator, CommandShortcut,
} from "@/components/ui/command";
import { ZOOM_PRESETS, useCanvasView } from "@/lib/canvas-view";
import { useCommentMode } from "@/lib/comment-mode";
import { COMPONENTS, SYSTEM_PAGES, titleize } from "@/lib/nav";
import { PROBLOCK_CATEGORY_META } from "@/lib/problocks-manifest";
import { useSystem } from "@/lib/system-store";
import { openCustomComponentDialog } from "./custom-component-dialog";

/** "Press [⌘] [K] to jump to any page, component or command." */
export function CommandPalette() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { setActive: setCommenting } = useCommentMode();
  const { duplicateSystem } = useSystem();
  const { zoomIn, zoomOut, zoomTo, zoomToFit } = useCanvasView();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((previous) => !previous);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title="Command menu"
      description="Search pages, components and actions"
    >
      <CommandInput placeholder="Type a command or search…" />
      <CommandList>
        {/* This palette searches pages, components and actions, so its miss
            names them. The generic wording lives on the Command demo's own
            empty-state row. */}
        <CommandEmpty>No command matches. Try a page or component name.</CommandEmpty>

        <CommandGroup heading="Pages">
          {SYSTEM_PAGES.map((page) => (
            <CommandItem key={page.href} value={`go to ${page.label}`} onSelect={() => go(page.href)}>
              Go to {page.label}
            </CommandItem>
          ))}
          <CommandItem value="go to all components" onSelect={() => go("/components")}>
            Go to All components
          </CommandItem>
          <CommandItem
            value="new custom component"
            onSelect={() => {
              setOpen(false);
              openCustomComponentDialog();
            }}
          >
            New custom component
          </CommandItem>
          <CommandItem value="go to problocks styles" onSelect={() => go("/brand/problocks")}>
            Go to ProBlocks styles
          </CommandItem>
          <CommandItem value="go to updates" onSelect={() => go("/updates")}>
            Go to Updates
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Components">
          {COMPONENTS.map((slug) => (
            <CommandItem
              key={slug}
              value={`go to ${titleize(slug)}`}
              onSelect={() => go(`/components/${slug}`)}
            >
              Go to {titleize(slug)}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="ProBlocks">
          {PROBLOCK_CATEGORY_META.map((category) => (
            <CommandItem
              key={`${category.group}/${category.id}`}
              value={`problocks ${category.label}`}
              onSelect={() => go(`/brand/problocks/${category.group}/${category.id}`)}
            >
              {category.label}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Canvas">
          <CommandItem value="zoom in" onSelect={() => { zoomIn(); setOpen(false); }}>
            Zoom in
            <CommandShortcut>⌘ +</CommandShortcut>
          </CommandItem>
          <CommandItem value="zoom out" onSelect={() => { zoomOut(); setOpen(false); }}>
            Zoom out
            <CommandShortcut>⌘ −</CommandShortcut>
          </CommandItem>
          <CommandItem value="zoom to fit" onSelect={() => { zoomToFit(); setOpen(false); }}>
            Zoom to fit
            <CommandShortcut>⌘ 1</CommandShortcut>
          </CommandItem>
          {ZOOM_PRESETS.map(({ zoom: step, label }) => (
            <CommandItem
              key={step}
              value={`zoom to ${step}%`}
              onSelect={() => { zoomTo(step); setOpen(false); }}
            >
              {label}
              {step === 100 && <CommandShortcut>⌘ 0</CommandShortcut>}
            </CommandItem>
          ))}
          <CommandItem value="dark canvas" onSelect={() => { setTheme("dark"); setOpen(false); }}>
            Dark canvas
          </CommandItem>
          <CommandItem value="light canvas" onSelect={() => { setTheme("light"); setOpen(false); }}>
            Light canvas
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Actions">
          <CommandItem
            value="switch theme"
            onSelect={() => {
              setTheme(resolvedTheme === "dark" ? "light" : "dark");
              setOpen(false);
            }}
          >
            {resolvedTheme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            <CommandShortcut>D</CommandShortcut>
          </CommandItem>
          <CommandItem
            value="leave a comment"
            onSelect={() => {
              setCommenting(true);
              setOpen(false);
            }}
          >
            Leave a comment
            <CommandShortcut>C</CommandShortcut>
          </CommandItem>
          <CommandItem
            value="duplicate system"
            onSelect={() => {
              duplicateSystem();
              setOpen(false);
            }}
          >
            Duplicate system
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
