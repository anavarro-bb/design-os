"use client";

import { Suspense, type ReactNode } from "react";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { SystemStyle } from "@/components/preview/system-style";
import { CanvasSurface } from "./canvas-surface";
import { CommandPalette } from "./command-palette";
import { CustomComponentDialog } from "./custom-component-dialog";
import { ShortcutsDialog } from "./shortcuts-dialog";
import { CommentLayer } from "./comment-mode";
import { CanvasToolbar } from "./canvas-toolbar";
import { Inspector } from "./inspector";
import { LayersPanel } from "./layers-panel";
import { Sidebar } from "./sidebar";
import { TopBar } from "./top-bar";

/** Reference app defaults: 280px of a 1710px viewport, both panels drag-resizable.
 *  v4 sizes are percentages when numeric; px strings are ignored. */
const SIDE_PANEL = "16.4%";

const HANDLE = "bg-app-line hover:bg-app-line-strong data-[state=drag]:bg-app-accent";

/** The reference names each pane while it loads, rather than flashing blank. */
function Loading({ label }: { label: string }) {
  return (
    <p className="px-[var(--app-section-pad-x)] py-[var(--app-section-pad-y)] text-app-fg-subtle">
      {label}
    </p>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-dvh flex-col">
      {/* The reference refuses small screens outright rather than reflowing its
          three resizable panes; the shell below stays mounted for the desktop
          breakpoint and up. */}
      <div className="grid h-dvh place-items-center px-8 text-center text-app-fg-muted md:hidden">
        Design OS works best on a Desktop. Open the app on
        your computer.
      </div>
      <div className="hidden min-h-0 flex-1 flex-col md:flex">
      <SystemStyle />
      <Suspense fallback={null}>
        <CommandPalette />
      </Suspense>
      <ShortcutsDialog />
      <CustomComponentDialog />
      <TopBar />
      <ResizablePanelGroup orientation="horizontal" className="min-h-0 flex-1">
        <ResizablePanel
          id="navigation"
          defaultSize={SIDE_PANEL}
          minSize="12%"
          maxSize="28%"
        >
          <ResizablePanelGroup orientation="vertical">
            <ResizablePanel id="pages" defaultSize="82%" minSize="30%">
              <Suspense fallback={<Loading label="Loading the systems…" />}>
                <Sidebar />
              </Suspense>
            </ResizablePanel>
            <ResizableHandle aria-label="Resize component layers" className={HANDLE} />
            <ResizablePanel id="layers" defaultSize="18%" minSize="8%">
              <Suspense fallback={<Loading label="Loading your design system" />}>
                <LayersPanel />
              </Suspense>
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
        <ResizableHandle aria-label="Resize navigation" className={HANDLE} />
        <ResizablePanel id="canvas" defaultSize="67.2%" minSize="30%">
          <main className="flex h-full min-h-0 flex-col">
            <Suspense fallback={<Loading label="Loading your systems…" />}>
              <CanvasToolbar />
            </Suspense>
            <CanvasSurface>
              {children}
              <Suspense fallback={<Loading label="Loading the comments…" />}>
                <CommentLayer />
              </Suspense>
            </CanvasSurface>
          </main>
        </ResizablePanel>
        <ResizableHandle aria-label="Resize inspector" className={HANDLE} />
        <ResizablePanel
          id="inspector"
          defaultSize={SIDE_PANEL}
          minSize="12%"
          maxSize="28%"
        >
          <Suspense fallback={<Loading label="Loading tokens…" />}>
            <Inspector />
          </Suspense>
        </ResizablePanel>
      </ResizablePanelGroup>
      </div>
    </div>
  );
}
