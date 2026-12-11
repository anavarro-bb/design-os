"use client";

import {
  Combobox, ComboboxChip, ComboboxChips, ComboboxChipsInput, ComboboxCollection, ComboboxContent,
  ComboboxEmpty, ComboboxGroup, ComboboxInput, ComboboxItem, ComboboxLabel, ComboboxList,
  ComboboxValue, useComboboxAnchor,
} from "@/components/ui/combobox";
import { Label } from "@/components/ui/label";
import { VariantGrid, VariantRow } from "../variant-grid";

const FONTS = ["Inter", "Geist", "Manrope", "Figtree", "IBM Plex Sans", "Lora", "Merriweather"];

const FONT_GROUPS = [
  { label: "Sans-serif", items: ["Inter", "Geist", "Manrope", "Figtree", "IBM Plex Sans"] },
  { label: "Serif", items: ["Lora", "Merriweather"] },
];

export default function ComboboxDemo() {
  const chipsAnchor = useComboboxAnchor();

  return (
    <VariantGrid>
      <VariantRow title="Single select">
        <Combobox items={FONTS}>
          <ComboboxInput placeholder="Body font" className="w-64" />
          <ComboboxContent>
            <ComboboxEmpty>No font found.</ComboboxEmpty>
            <ComboboxList>
              {(font: string) => (
                <ComboboxItem key={font} value={font}>
                  {font}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </VariantRow>
      <VariantRow title="With chips (multiple)">
        <Combobox items={FONTS} multiple defaultValue={["Inter", "Geist"]}>
          <ComboboxChips ref={chipsAnchor} className="w-72">
            <ComboboxValue>
              {(value: string[]) =>
                value.map((font) => <ComboboxChip key={font}>{font}</ComboboxChip>)
              }
            </ComboboxValue>
            <ComboboxChipsInput placeholder="Add a fallback font..." />
          </ComboboxChips>
          <ComboboxContent anchor={chipsAnchor}>
            <ComboboxEmpty>No font found.</ComboboxEmpty>
            <ComboboxList>
              {(font: string) => (
                <ComboboxItem key={font} value={font}>
                  {font}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </VariantRow>
      <VariantRow title="Grouped items">
        <Combobox items={FONT_GROUPS.flatMap((group) => group.items)}>
          <ComboboxInput placeholder="Pick a font" className="w-64" />
          <ComboboxContent>
            <ComboboxEmpty>No font found.</ComboboxEmpty>
            <ComboboxList>
              {FONT_GROUPS.map((group) => (
                <ComboboxGroup key={group.label} items={group.items}>
                  <ComboboxLabel>{group.label}</ComboboxLabel>
                  <ComboboxCollection>
                    {(font: string) => (
                      <ComboboxItem key={font} value={font}>
                        {font}
                      </ComboboxItem>
                    )}
                  </ComboboxCollection>
                </ComboboxGroup>
              ))}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </VariantRow>
      <VariantRow title="Empty state">
        <Combobox items={[]}>
          <ComboboxInput placeholder="Search icon packs" className="w-64" />
          <ComboboxContent>
            <ComboboxEmpty>No icon packs available.</ComboboxEmpty>
          </ComboboxContent>
        </Combobox>
      </VariantRow>
      <VariantRow title="Filtered to no results">
        <Combobox items={FONTS}>
          <ComboboxInput placeholder="Try Comic Sans" className="w-64" />
          <ComboboxContent>
            <ComboboxEmpty>No matches</ComboboxEmpty>
            <ComboboxList>
              {(font: string) => (
                <ComboboxItem key={font} value={font}>
                  {font}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </VariantRow>
      <VariantRow title="In context">
        <div className="grid w-64 gap-1.5">
          <Label htmlFor="body-font">Body font</Label>
          <Combobox items={FONTS} defaultValue="Geist">
            <ComboboxInput id="body-font" showClear />
            <ComboboxContent>
              <ComboboxEmpty>No font found.</ComboboxEmpty>
              <ComboboxList>
                {(font: string) => (
                  <ComboboxItem key={font} value={font}>
                    {font}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          <p className="text-muted-foreground text-xs">Applied to body text and form labels.</p>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
