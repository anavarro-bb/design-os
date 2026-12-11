"use client";

import { usePathname } from "next/navigation";
import { useCanvasView } from "@/lib/canvas-view";
import {
  PROBLOCK_SHARED, PROBLOCK_SUPPORT,
} from "@/lib/problocks-manifest";
import { blocksFor, categoryLabel, groupLabel } from "@/lib/problocks";
import { CollapsibleSection, PanelRow, PanelSection } from "./primitives";

/** The Style tab on a ProBlocks page: what the category ships and what it needs. */
export function ProBlocksPanel() {
  const pathname = usePathname();
  const { viewport } = useCanvasView();
  const [, , , group, category] = pathname.split("/");

  const blocks = group && category ? blocksFor(group, category) : [];
  const free = blocks.filter((block) => !block.pro).length;

  const support = PROBLOCK_SUPPORT.filter((entry) => entry.source.includes(`/${category}/`));

  return (
    <>
      <div className="px-[var(--app-section-pad-x)] pt-[var(--app-section-pad-y)]">
        <h2 className="font-[var(--app-weight-strong)] text-app-fg">
          {category ? categoryLabel(group, category) : "ProBlocks"}
        </h2>
      </div>

      <PanelSection title="Styling">
        <PanelRow label="Size">
          {viewport === "desktop" ? "Desktop" : viewport === "tablet" ? "Tablet" : "Mobile"}
        </PanelRow>
        <p className="text-app-fg-subtle">
          On ProBlocks pages, pick Desktop, Tablet or Mobile at the top to style each size.
        </p>
      </PanelSection>

      <PanelSection title="Category">
        <PanelRow label="Group">{group ? groupLabel(group) : "—"}</PanelRow>
        <PanelRow label="Blocks">{blocks.length}</PanelRow>
        <PanelRow label="Free">{free}</PanelRow>
        <p className="text-app-fg-subtle">Every block can be edited.</p>
        <p className="text-app-fg-subtle">
          Without Pro only the free blocks can be read or edited; the others are locked.
        </p>
        <PanelRow label="Pro">{blocks.length - free}</PanelRow>
      </PanelSection>

      <CollapsibleSection title="Shared classes" defaultOpen={false}>
        {PROBLOCK_SHARED.map((shared) => (
          <PanelRow
            key={shared.className}
            label={<span className="font-app-mono">.{shared.className}</span>}
          >
            <span className="text-app-fg-subtle">
              {shared.desktopPrefix ? `${shared.desktopPrefix}:` : ""}
              {shared.label}
            </span>
          </PanelRow>
        ))}
      </CollapsibleSection>

      <CollapsibleSection title="Support components" defaultOpen={false}>
        {support.length === 0 ? (
          <p className="text-app-fg-subtle">This category needs none of its own.</p>
        ) : (
          support.map((entry) => (
            <PanelRow key={entry.name} label={<span className="font-app-mono">{entry.name}</span>}>
              <span className="text-app-fg-subtle">
                {entry.dependencies.length > 0 ? entry.dependencies.join(", ") : "no dependencies"}
              </span>
            </PanelRow>
          ))
        )}
      </CollapsibleSection>
    </>
  );
}
