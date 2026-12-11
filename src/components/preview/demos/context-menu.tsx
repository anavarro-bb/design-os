"use client";

import { useState } from "react";
import {
  ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem,
  ContextMenuGroup, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator,
  ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { Download, FileJson, Image as ImageIcon } from "lucide-react";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function ContextMenuDemo() {
  // Menu content unmounts on close, so a `defaultChecked`/`defaultValue` inside
  // it would reset on every reopen. State has to live out here.
  const [snap, setSnap] = useState(true);
  const [rulers, setRulers] = useState(false);
  const [zoom, setZoom] = useState("100");

  return (
    <VariantGrid>
      <VariantRow title="Right-click target">
        <ContextMenu>
          <ContextMenuTrigger className="border-border text-muted-foreground flex h-32 w-80 items-center justify-center rounded-lg border border-dashed text-sm">
            Right-click this canvas
          </ContextMenuTrigger>
          <ContextMenuContent className="w-52">
            <ContextMenuGroup>
              <ContextMenuLabel>Layer</ContextMenuLabel>
            </ContextMenuGroup>
            <ContextMenuSeparator />
            <ContextMenuItem>
              Copy tokens
              <ContextMenuShortcut>⌘C</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>Reset overrides</ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">Delete layer</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </VariantRow>
      <VariantRow title="With submenu">
        <ContextMenu>
          <ContextMenuTrigger className="border-border text-muted-foreground flex h-32 w-80 items-center justify-center rounded-lg border border-dashed text-sm">
            Right-click a component row
          </ContextMenuTrigger>
          <ContextMenuContent className="w-56">
            <ContextMenuItem>Rename component</ContextMenuItem>
            <ContextMenuSub>
              <ContextMenuSubTrigger>
                <Download /> Export as
              </ContextMenuSubTrigger>
              <ContextMenuSubContent>
                <ContextMenuItem>
                  <FileJson /> Registry JSON
                </ContextMenuItem>
                <ContextMenuItem>
                  <ImageIcon /> PNG preview
                </ContextMenuItem>
              </ContextMenuSubContent>
            </ContextMenuSub>
          </ContextMenuContent>
        </ContextMenu>
      </VariantRow>
      <VariantRow title="Checkboxes and radio items">
        <ContextMenu>
          <ContextMenuTrigger className="border-border text-muted-foreground flex h-32 w-80 items-center justify-center rounded-lg border border-dashed text-sm">
            Right-click the preview pane
          </ContextMenuTrigger>
          <ContextMenuContent className="w-52">
            <ContextMenuCheckboxItem checked={snap} onCheckedChange={setSnap}>
              Snap to grid
            </ContextMenuCheckboxItem>
            <ContextMenuCheckboxItem checked={rulers} onCheckedChange={setRulers}>
              Show rulers
            </ContextMenuCheckboxItem>
            <ContextMenuSeparator />
            <ContextMenuRadioGroup value={zoom} onValueChange={setZoom}>
              <ContextMenuLabel>Zoom</ContextMenuLabel>
              <ContextMenuRadioItem value="50">50%</ContextMenuRadioItem>
              <ContextMenuRadioItem value="100">100%</ContextMenuRadioItem>
              <ContextMenuRadioItem value="200">200%</ContextMenuRadioItem>
            </ContextMenuRadioGroup>
          </ContextMenuContent>
        </ContextMenu>
      </VariantRow>
      <VariantRow title="In context">
        <div className="w-full max-w-sm divide-y rounded-lg border text-sm">
          <ContextMenu>
            <ContextMenuTrigger className="flex items-center justify-between px-3 py-2">
              <span>Button</span>
              <span className="text-muted-foreground text-xs">Right-click for actions</span>
            </ContextMenuTrigger>
            <ContextMenuContent className="w-44">
              <ContextMenuItem>Duplicate</ContextMenuItem>
              <ContextMenuItem>Export registry entry</ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem variant="destructive">Delete component</ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
          <div className="text-muted-foreground flex items-center justify-between px-3 py-2">
            <span>Badge</span>
            <span className="text-xs">Right-click for actions</span>
          </div>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
