"use client";

import { useState } from "react";
import { XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function SelectDemo() {
  // Controlled so the adjacent clear button has something to clear.
  const [mode, setMode] = useState<string | null>(null);

  return (
    <VariantGrid>
      <VariantRow title="Default">
        <Select defaultValue="neutral">
          <SelectTrigger className="w-56">
            <SelectValue placeholder="Base color">
              {(value: string) => value.charAt(0).toUpperCase() + value.slice(1)}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Base color</SelectLabel>
              <SelectItem value="neutral">Neutral</SelectItem>
              <SelectItem value="stone">Stone</SelectItem>
              <SelectItem value="zinc">Zinc</SelectItem>
              <SelectItem value="slate">Slate</SelectItem>
              <SelectItem value="gray">Gray</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </VariantRow>
      <VariantRow title="Small">
        <Select defaultValue="md">
          <SelectTrigger size="sm" className="w-40">
            <SelectValue placeholder="Radius" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sm">0.375rem</SelectItem>
            <SelectItem value="md">0.625rem</SelectItem>
            <SelectItem value="lg">1rem</SelectItem>
          </SelectContent>
        </Select>
      </VariantRow>
      <VariantRow title="Disabled">
        <Select disabled>
          <SelectTrigger className="w-56">
            <SelectValue placeholder="Accent (Pro)" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">None</SelectItem>
          </SelectContent>
        </Select>
      </VariantRow>
      <VariantRow title="Clearable">
        <div className="flex items-center gap-1">
          <Select value={mode} onValueChange={setMode}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Not set" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="auto">Auto</SelectItem>
              <SelectItem value="manual">Manual</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Clear button"
            onClick={() => setMode(null)}
          >
            <XIcon className="size-4" />
          </Button>
        </div>
      </VariantRow>
      <VariantRow title="In context">
        <div className="flex items-center gap-2 rounded-lg border p-2">
          <span className="text-sm">Export as</span>
          <Select defaultValue="json">
            <SelectTrigger size="sm" className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="json">JSON</SelectItem>
              <SelectItem value="css">CSS variables</SelectItem>
              <SelectItem value="tailwind">Tailwind config</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
