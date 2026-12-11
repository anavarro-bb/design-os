"use client";

import { useState } from "react";
import { DEFAULT_SYSTEM, useSystem } from "@/lib/system-store";
import { fontFamily } from "@/lib/fonts-manifest";
import { ACCENTS, BASE_COLORS } from "@/lib/themes-manifest";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { PanelRow, PanelSection } from "./primitives";

export function SystemPanel() {
  const { system, systems, update, duplicateSystem, deleteSystem } = useSystem();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const themeValues = system.radius === DEFAULT_SYSTEM.radius ? 0 : 1;
  const baseSwatch =
    BASE_COLORS.find((theme) => theme.name === system.baseColor)?.light.primary ?? "transparent";
  const accentSwatch =
    ACCENTS.find((theme) => theme.name === system.accent)?.light.primary ?? "transparent";

  return (
    <>
      <div className="px-[var(--app-section-pad-x)] pt-[var(--app-section-pad-y)]">
        <h2 className="font-[var(--app-weight-strong)] text-app-fg">System</h2>
      </div>

      <PanelSection title="Identity">
        <PanelRow label="Name">
          <input
            aria-label="System name"
            key={system.name}
            defaultValue={system.name}
            onBlur={(e) => update({ name: e.target.value.trim() || "Untitled system" })}
            className="h-7 w-full min-w-0 max-w-[var(--app-search-w)] rounded-[var(--app-radius-md)] bg-app-surface-sunken px-2 text-right text-app-fg outline-none"
          />
        </PanelRow>
        <PanelRow label="Slug">{system.slug}</PanelRow>
        {system.presetCode && (
          <PanelRow
            label={
              <span title="The code this system was imported from. Kept for provenance.">
                Preset code
              </span>
            }
          >
            <span className="font-app-mono">{system.presetCode}</span>
          </PanelRow>
        )}
      </PanelSection>

      <PanelSection title="Foundation">
        <PanelRow label="Style">{system.style}</PanelRow>
        <PanelRow label="Base color">
          <div className="flex items-center gap-1.5">
            <span
              aria-hidden
              className="size-3.5 rounded-[var(--app-radius-sm)] border border-app-line"
              style={{ background: baseSwatch }}
            />
            <select
              aria-label="Base color"
              value={system.baseColor}
              onChange={(event) => update({ baseColor: event.target.value })}
              className="h-7 rounded-[var(--app-radius-md)] bg-app-surface-sunken px-1.5 text-app-fg outline-none"
            >
              {BASE_COLORS.map((theme) => (
                <option key={theme.name} value={theme.name}>
                  {theme.title}
                </option>
              ))}
            </select>
          </div>
        </PanelRow>
        <PanelRow label="Accent">
          <div className="flex items-center gap-1.5">
            <span
              aria-hidden
              className="size-3.5 rounded-[var(--app-radius-sm)] border border-app-line"
              style={{ background: accentSwatch }}
            />
            <select
              aria-label="Accent"
              value={system.accent}
              onChange={(event) => update({ accent: event.target.value })}
              className="h-7 rounded-[var(--app-radius-md)] bg-app-surface-sunken px-1.5 text-app-fg outline-none"
            >
              <option value="none">none</option>
              {ACCENTS.map((theme) => (
                <option key={theme.name} value={theme.name}>
                  {theme.title}
                </option>
              ))}
            </select>
          </div>
        </PanelRow>
        <PanelRow label="Icons">{system.icons}</PanelRow>
        <PanelRow label="Body font">{fontFamily(system.bodyFont)}</PanelRow>
        <PanelRow label="Radius">{system.radius}rem</PanelRow>
      </PanelSection>

      <PanelSection title="Changes" hint="What this overrides on top of the style">
        <PanelRow label="Light tokens">{Object.keys(system.light).length}</PanelRow>
        <PanelRow label="Dark tokens">{Object.keys(system.dark).length}</PanelRow>
        <PanelRow
          label={
            <span title="Radius, spacing, letter spacing and the shadow seed.">Theme values</span>
          }
        >
          {themeValues}
        </PanelRow>
        <PanelRow label="Custom tokens">0</PanelRow>
      </PanelSection>

      <PanelSection title="Actions">
        <button
          type="button"
          onClick={() => duplicateSystem()}
          className="h-8 w-full rounded-[var(--app-radius-control)] border border-app-line bg-app-surface text-app-fg hover:bg-app-surface-hover"
        >
          Duplicate system
        </button>
        <button
          type="button"
          disabled={systems.length === 1}
          onClick={() => setConfirmDelete(true)}
          className="h-8 w-full rounded-[var(--app-radius-control)] bg-app-danger-tint text-app-danger-text hover:brightness-95 disabled:pointer-events-none disabled:opacity-50"
        >
          Delete system
        </button>
      </PanelSection>

      {/* A destructive confirmation belongs in an alert dialog, not a plain one:
          it traps focus on the cancel action and is announced as an alert. */}
      <AlertDialog open={confirmDelete} onOpenChange={setConfirmDelete}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete system</AlertDialogTitle>
            <AlertDialogDescription>
              This removes the system from this browser. It cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                deleteSystem(system.id);
                setConfirmDelete(false);
              }}
            >
              Delete system
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
