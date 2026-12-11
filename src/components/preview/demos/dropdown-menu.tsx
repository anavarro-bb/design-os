"use client";

import { useState } from "react";
import { useDemoProp } from "@/lib/demo-props";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup,
  DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem,
  DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent,
  DropdownMenuSubTrigger, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Copy, Download, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function DropdownMenuDemo() {
  const side = useDemoProp<"top" | "right" | "bottom" | "left">("dropdown-menu", "side", "bottom");
  const align = useDemoProp<"start" | "center" | "end">("dropdown-menu", "align", "start");
  // Menu content unmounts on close, so a `defaultChecked`/`defaultValue` inside
  // it would reset on every reopen. State has to live out here.
  const [darkTokens, setDarkTokens] = useState(true);
  const [density, setDensity] = useState("comfortable");

  return (
    <VariantGrid>
      <VariantRow title="Actions">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline">System</Button>} />
          <DropdownMenuContent side={side} align={align} className="w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Acme</DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <Copy /> Duplicate
                <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Download /> Export registry
                <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem checked={darkTokens} onCheckedChange={setDarkTokens}>
              Show dark tokens
            </DropdownMenuCheckboxItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <Trash2 /> Delete system
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </VariantRow>
      <VariantRow title="With submenu">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline">Component</Button>} />
          <DropdownMenuContent align="start" className="w-52">
            <DropdownMenuItem>
              <Pencil /> Rename
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <Download /> Export as
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Registry JSON</DropdownMenuItem>
                <DropdownMenuItem>PNG preview</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuContent>
        </DropdownMenu>
      </VariantRow>
      <VariantRow title="Radio group">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline">View density</Button>} />
          <DropdownMenuContent align="start" className="w-44">
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup value={density} onValueChange={setDensity}>
              <DropdownMenuLabel>Density</DropdownMenuLabel>
              <DropdownMenuRadioItem value="compact">Compact</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="comfortable">Comfortable</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="spacious">Spacious</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </VariantRow>
      <VariantRow title="In context">
        <div className="flex w-full max-w-sm items-center justify-between rounded-lg border px-3 py-2">
          <div>
            <p className="text-sm font-medium">Button</p>
            <p className="text-muted-foreground text-xs">Updated 2 days ago</p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="ghost" size="icon-sm" aria-label="Component actions" />}
            >
              <MoreHorizontal />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem>
                <Copy /> Duplicate
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Download /> Export
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">
                <Trash2 /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
