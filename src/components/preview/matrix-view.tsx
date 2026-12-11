"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useCanvasView } from "@/lib/canvas-view";
import { classesFor } from "@/lib/component-classes";
import { markersOfKind, slotMarker } from "@/lib/component-rules-manifest";
import { useLayerSelection } from "@/lib/layer-selection";
import { titleize } from "@/lib/nav";
import { MATRIX_RENDERERS } from "./registry";

const DEFAULT_AXIS = ["default"];
const LABEL_COL = "w-24 shrink-0 font-mono text-[11px] text-muted-foreground";

const cellId = (slug: string, variant: string, size: string) => `matrix-${slug}-${variant}-${size}`;

/** The component page's canvas: the live demo in "Demo", the variant × size
 *  grid in "Matrix" — same Docs/Preview state the toolbar already toggles. */
export function ComponentCanvas({ slug, children }: { slug: string; children: ReactNode }) {
  const { view } = useCanvasView();
  return view === "Preview" ? <MatrixView slug={slug} /> : <>{children}</>;
}

/** Variant × size grid, built from the component's real markers. Clicking a
 *  cell selects it through the shared layer-selection store; the canvas's own
 *  SelectionOverlay (already mounted by CanvasSurface) draws the outline and
 *  the name / measured-size badges from that same selection. */
export function MatrixView({ slug }: { slug: string }) {
  const render = MATRIX_RENDERERS[slug];
  // The reference's columns run default, xs, sm, lg, icon… — the order the
  // component declares them in, which the manifest's markers lose to
  // alphabetical sorting but the cva keeps.
  const declared = classesFor(slug);
  const groups = declared?.groups ?? {};
  // Not every component's second axis is literally named "variant"/"size"
  // (button-group and field only declare "orientation", input-group only
  // "align", attachment declares "size" and "orientation"). Prefer "variant"
  // for rows and "size" for columns when present — matching the reference's
  // button/badge/item/sidebar/toggle layout — and fall back to whichever
  // other single axis the component actually declares.
  const axisKeys = Object.keys(groups).filter((key) => Object.keys(groups[key]).length > 0);
  const rowsKey = axisKeys.includes("variant") ? "variant" : axisKeys[0];
  const colsKey =
    axisKeys.find((key) => key === "size" && key !== rowsKey) ??
    axisKeys.find((key) => key !== rowsKey);
  const variants = rowsKey
    ? Object.keys(groups[rowsKey])
    : markersOfKind(slug, "variant").map((marker) => marker.value);
  const sizes = colsKey
    ? Object.keys(groups[colsKey])
    : markersOfKind(slug, "size").map((marker) => marker.value);
  const rows = variants.length > 0 ? variants : DEFAULT_AXIS;
  const cols = sizes.length > 0 ? sizes : DEFAULT_AXIS;

  const { selected, select } = useLayerSelection();

  // Roving tabindex: only the focused (row, col) cell is in the tab order;
  // arrow keys move it, matching the reference's own keyboard grid.
  const [focused, setFocused] = useState({ row: 0, col: 0 });
  const cellRefs = useRef(new Map<string, HTMLDivElement>());

  const selectCell = useCallback(
    (tile: HTMLElement | null, variant: string, size: string) => {
      const target = tile?.querySelector<HTMLElement>("[data-slot]");
      if (!target) return;
      const id = cellId(slug, variant, size);
      target.dataset.layerId = id;
      select({
        id,
        name: titleize(slug),
        slot: target.dataset.slot ?? slug,
        tag: target.tagName.toLowerCase(),
        classes: target.className.split(/\s+/).filter(Boolean),
        marker: slotMarker(slug, target.dataset.slot ?? slug),
      });
      setFocused({ row: rows.indexOf(variant), col: cols.indexOf(size) });
    },
    [slug, select, rows, cols],
  );

  const onCellKeyDown = (event: React.KeyboardEvent, rowIndex: number, colIndex: number, variant: string, size: string) => {
    const moves: Record<string, [number, number]> = {
      ArrowRight: [0, 1],
      ArrowLeft: [0, -1],
      ArrowDown: [1, 0],
      ArrowUp: [-1, 0],
    };
    const delta = moves[event.key];
    if (delta) {
      event.preventDefault();
      const nextRow = Math.min(Math.max(rowIndex + delta[0], 0), rows.length - 1);
      const nextCol = Math.min(Math.max(colIndex + delta[1], 0), cols.length - 1);
      setFocused({ row: nextRow, col: nextCol });
      cellRefs.current.get(`${nextRow}-${nextCol}`)?.focus();
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectCell(event.currentTarget as HTMLElement, variant, size);
    }
  };

  const gridRef = useRef<HTMLDivElement>(null);
  const firstVariant = rows[0];
  const firstSize = cols[0];

  // "The first cell is selected": matches the reference opening a matrix with
  // its (first variant, first size) cell already outlined and badged. Only
  // fires when nothing live is already selected on this page (e.g. the Demo's
  // own root-select effect hasn't claimed a still-mounted element).
  useEffect(() => {
    if (!render) return;
    if (selected && document.querySelector(`[data-layer-id="${selected.id}"]`)) return;
    const id = window.setTimeout(() => {
      const first = gridRef.current?.querySelector<HTMLElement>("[data-cell]") ?? null;
      selectCell(first, firstVariant, firstSize);
    }, 80);
    return () => window.clearTimeout(id);
  }, [selected, render, firstVariant, firstSize, selectCell]);

  if (!render) {
    return (
      <p className="text-muted-foreground py-10 text-center text-sm">
        No matrix for {titleize(slug)} yet.
      </p>
    );
  }

  return (
    <div
      ref={gridRef}
      role="grid"
      aria-label={`${titleize(slug)} variant matrix`}
      className="flex flex-col gap-2.5"
    >
      <div role="row" className="flex gap-2.5">
        <div role="columnheader" aria-hidden className={LABEL_COL} />
        {cols.map((size) => (
          <div
            key={size}
            role="columnheader"
            className="flex h-5 w-[90px] shrink-0 items-end justify-center font-mono text-[11px] text-muted-foreground"
          >
            {size}
          </div>
        ))}
      </div>

      {rows.map((variant, rowIndex) => (
        <div key={variant} role="row" className="flex items-center gap-2.5">
          <div role="rowheader" className={`${LABEL_COL} text-right`}>{variant}</div>
          {cols.map((size, colIndex) => {
            const active = focused.row === rowIndex && focused.col === colIndex;
            return (
              <div
                key={size}
                ref={(element) => {
                  if (element) cellRefs.current.set(`${rowIndex}-${colIndex}`, element);
                  else cellRefs.current.delete(`${rowIndex}-${colIndex}`);
                }}
                data-cell
                role="gridcell"
                aria-label={`${variant} ${size}`}
                tabIndex={active ? 0 : -1}
                onClick={(event) => selectCell(event.currentTarget, variant, size)}
                onKeyDown={(event) => onCellKeyDown(event, rowIndex, colIndex, variant, size)}
                onFocus={() => setFocused({ row: rowIndex, col: colIndex })}
                className="flex h-[60px] w-[90px] shrink-0 items-center justify-center rounded-md border border-border bg-background"
              >
                {render(variant, size)}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
