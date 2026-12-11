"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { VariantGrid, VariantRow } from "../variant-grid";

const CHANGELOG = `v2.4 adds the destructive Code Block variant.
Fixed radius tokens drifting in dark mode.
Renamed --accent to --accent-foreground.
Combobox fields can now show a clear button.
Sidebar groups can carry a second action.`;

export default function TextareaDemo() {
  const [expanded, setExpanded] = useState(false);

  return (
    <VariantGrid>
      <VariantRow title="Default">
        <Textarea className="w-80" placeholder="Add any notes for this system..." />
      </VariantRow>
      <VariantRow title="With label">
        <div className="grid w-80 gap-2">
          <Label htmlFor="notes">Notes</Label>
          <Textarea id="notes" defaultValue="Neutral base, 0.625rem radius." />
        </div>
      </VariantRow>
      <VariantRow title="States">
        <Textarea className="w-56" placeholder="Disabled" disabled />
        <Textarea className="w-56" defaultValue="Radius value is out of range" aria-invalid />
      </VariantRow>
      <VariantRow title="Max lines">
        <div className="grid w-80 gap-2">
          <Label htmlFor="changelog">Changelog</Label>
          <Textarea
            id="changelog"
            readOnly
            value={CHANGELOG}
            rows={expanded ? 5 : 2}
            className="resize-none"
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="w-fit"
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? "Show less" : "Show all 5 lines"}
          </Button>
        </div>
      </VariantRow>
      <VariantRow title="In context">
        <div className="grid w-80 gap-2 rounded-lg border p-4">
          <Label htmlFor="export-notes">Export notes</Label>
          <Textarea
            id="export-notes"
            placeholder="What changed in this export?"
            className="min-h-20"
          />
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
