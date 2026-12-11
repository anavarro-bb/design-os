"use client";

import { useState } from "react";
import {
  Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarMenu, MenubarRadioGroup,
  MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarTrigger,
} from "@/components/ui/menubar";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function MenubarDemo() {
  const [showGrid, setShowGrid] = useState(true);
  const [theme, setTheme] = useState("light");

  return (
    <VariantGrid>
      <VariantRow title="Default">
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>System</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                New system <MenubarShortcut>⌘N</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>Duplicate</MenubarItem>
              <MenubarSeparator />
              <MenubarItem>
                Export registry <MenubarShortcut>⌘E</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                Undo <MenubarShortcut>⌘Z</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Light</MenubarItem>
              <MenubarItem>Dark</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </VariantRow>
      <VariantRow title="Checkboxes and radios">
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
                Show grid
              </MenubarCheckboxItem>
              <MenubarSeparator />
              <MenubarRadioGroup value={theme} onValueChange={setTheme}>
                <MenubarRadioItem value="light">Light</MenubarRadioItem>
                <MenubarRadioItem value="dark">Dark</MenubarRadioItem>
              </MenubarRadioGroup>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </VariantRow>
      <VariantRow title="Destructive item">
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>System</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Rename</MenubarItem>
              <MenubarSeparator />
              <MenubarItem variant="destructive">Delete system</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </VariantRow>
      <VariantRow title="In context">
        <div className="flex w-full max-w-md items-center justify-between rounded-lg border p-2">
          <Menubar className="border-none p-0">
            <MenubarMenu>
              <MenubarTrigger>File</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>Save system</MenubarItem>
                <MenubarItem>Export registry</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>View</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>Light</MenubarItem>
                <MenubarItem>Dark</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
          <span className="text-xs text-muted-foreground">Neutral · 0.625rem</span>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
