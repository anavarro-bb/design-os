"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList,
  CommandShortcut,
} from "@/components/ui/command";
import { Copy, FileJson, Palette, Ruler, SquareStack, Type } from "lucide-react";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function CommandDemo() {
  const [open, setOpen] = useState(false);

  return (
    <VariantGrid>
      <VariantRow title="Inline">
        <Command className="w-full max-w-md rounded-lg border">
          <CommandInput placeholder="Jump to a page..." />
          <CommandList>
            <CommandEmpty>No results.</CommandEmpty>
            <CommandGroup heading="Pages">
              <CommandItem>
                <Palette /> Color
              </CommandItem>
              <CommandItem>
                <Type /> Typography
              </CommandItem>
              <CommandItem>
                <Ruler /> Radius
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </VariantRow>
      <VariantRow title="Grouped with shortcuts">
        <Command className="w-full max-w-md rounded-lg border">
          <CommandInput placeholder="Search actions..." />
          <CommandList>
            <CommandEmpty>No results.</CommandEmpty>
            <CommandGroup heading="Actions">
              <CommandItem>
                <FileJson /> Export registry
                <CommandShortcut>⌘E</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <Copy /> Duplicate system
                <CommandShortcut>⌘D</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </VariantRow>
      <VariantRow title="Empty state">
        <Command className="w-full max-w-md rounded-lg border">
          <CommandInput placeholder="Search tokens..." />
          <CommandList>
            <CommandEmpty>No command matches. Try a different word.</CommandEmpty>
          </CommandList>
        </Command>
      </VariantRow>
      <VariantRow title="In context">
        <Button variant="outline" onClick={() => setOpen(true)}>
          <SquareStack /> Switch system
        </Button>
        <CommandDialog
          open={open}
          onOpenChange={setOpen}
          title="Switch system"
          description="Search your design systems"
        >
          <CommandInput placeholder="Search systems..." />
          <CommandList>
            <CommandEmpty>No system found.</CommandEmpty>
            <CommandGroup heading="Design systems">
              <CommandItem>Acme</CommandItem>
              <CommandItem>Acme — dark preview</CommandItem>
              <CommandItem>Client sandbox</CommandItem>
            </CommandGroup>
          </CommandList>
        </CommandDialog>
      </VariantRow>
    </VariantGrid>
  );
}
