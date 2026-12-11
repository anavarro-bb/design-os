"use client";

import { IconPlus, IconX } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { markersOfKind, rulesFor, slotMarker, type ComponentMarker } from "@/lib/component-rules-manifest";
import { statesFor } from "@/lib/component-states";
import { useDemoProps, type PropSpec } from "@/lib/demo-props";
import { useLayerSelection } from "@/lib/layer-selection";
import { useSystem } from "@/lib/system-store";
import { titleize } from "@/lib/nav";
import { LayerStyle } from "./layer-style";
import { PropsPanel } from "./props-panel";
import { CompactRow, PanelRow, PanelSection, ResetButton } from "./primitives";
import { openInspectorTab } from "../inspector";
import { previewDocument } from "@/lib/preview-frame";

/** The Style tab on a component page: the selected layer and its utilities. */
export function ComponentPanel({ slug }: { slug: string }) {
  const { selected, setClasses, select } = useLayerSelection();

  // The reference opens a component page with that component's own properties
  // already in the inspector, so the root instance is the default selection.
  useEffect(() => {
    if (selected) return;
    const id = window.setTimeout(() => {
      const root = previewDocument().querySelector<HTMLElement>(`.preview [data-slot="${slug}"]`);
      if (!root) return;
      root.dataset.layerId ||= `root-${slug}`;
      select({
        id: root.dataset.layerId,
        name: titleize(slug),
        slot: slug,
        tag: root.tagName.toLowerCase(),
        classes: root.className.split(/\s+/).filter(Boolean),
        marker: slotMarker(slug, slug),
      });
    }, 80);
    return () => window.clearTimeout(id);
  }, [selected, slug, select]);
  if (!selected) {
    return (
      <>
        <div className="px-[var(--app-section-pad-x)] pt-[var(--app-section-pad-y)]">
          <h2 className="font-[var(--app-weight-strong)] text-app-fg">{titleize(slug)}</h2>
        </div>
        <PanelSection title="">
          <p className="text-app-fg-muted">
            Select the component page from the panel above to edit the component layers.
          </p>
        </PanelSection>

        <PropsPanel slug={slug} />
      </>
    );
  }

  const rules = rulesFor(slug);
  const slotDefault =
    rules?.markers.find((marker) => marker.kind === "slot" && marker.value === selected.slot)?.classes ?? [];
  const layerRules =
    (rules?.markers.some((marker) => marker.kind === "slot" && marker.value === selected.slot) ? 1 : 0) +
    (markersOfKind(slug, "variant").length > 0 ? 1 : 0) +
    (markersOfKind(slug, "size").length > 0 ? 1 : 0);

  return (
    <>
      <div className="flex h-8 items-center justify-between px-[var(--app-section-pad-x)] pt-[var(--app-section-pad-y)]">
        <h2 className="truncate font-[var(--app-weight-strong)] text-app-fg">{selected.name}</h2>
        <ResetButton label="Reset a rule" onReset={() => setClasses(slotDefault)} />
      </div>

      <PanelSection title="">
        <VariantAxisRows slug={slug} />
      </PanelSection>

      <LayerStyle />

      <PropsPanel slug={slug} />



      {/* The reference closes a component page's Style tab with the number of
          rules governing the selected layer and a jump to the Utilities tab:
          its slot rule plus the variant and size rules in effect — 3 for
          Button's root, against the 15 the whole page declares. */}
      <div className="mt-auto flex items-center justify-between gap-2 border-t border-app-line px-[var(--app-section-pad-x)] py-[var(--app-section-pad-y)]">
        <span className="text-app-fg-subtle">
          {layerRules} {layerRules === 1 ? "rule" : "rules"}
        </span>
        <button
          type="button"
          onClick={() => openInspectorTab("Utilities")}
          className="h-7 rounded-[var(--app-radius-md)] px-2 text-app-fg-muted hover:bg-app-surface-hover hover:text-app-fg"
        >
          See Utilities
        </button>
      </div>
    </>
  );
}

/** The four compact rows at the top of a component page: Variant, Size, State
 *  and Axis, plus the Manage variants button that opens the full editor. */
function VariantAxisRows({ slug }: { slug: string }) {
  const { system, setMarker, resetMarker } = useSystem();
  const { selected } = useLayerSelection();
  const { specs, valueOf: demoValueOf, set: setDemoProp } = useDemoProps(slug);
  const [manage, setManage] = useState(false);
  const [openMarker, setOpenMarker] = useState<string | null>(null);
  const [axisDraft, setAxisDraft] = useState<string | null>(null);
  const [forcedState, setForcedState] = useState("");

  const rules = rulesFor(slug);
  const variants = markersOfKind(slug, "variant");
  const sizes = markersOfKind(slug, "size");
  const states = statesFor(slug);
  if (!rules || (variants.length === 0 && sizes.length === 0)) return null;

  const variantSpec = specs.find(
    (spec): spec is PropSpec & { kind: "enum" } => spec.name === "variant" && spec.kind === "enum",
  );
  const sizeSpec = specs.find(
    (spec): spec is PropSpec & { kind: "enum" } => spec.name === "size" && spec.kind === "enum",
  );

  const toggleState = (next: string) => {
    const element =
      selected && previewDocument().querySelector<HTMLElement>(`[data-layer-id="${selected.id}"]`);
    if (element && forcedState) element.removeAttribute(forcedState);
    if (element && next) element.setAttribute(next, "");
    setForcedState(next);
  };

  const rows = (markers: ComponentMarker[]) =>
    markers.map((marker) => {
      const edited = system.markers[marker.marker];
      const classes = edited ?? marker.classes;
      const isOpen = openMarker === marker.marker;

      return (
        <div key={marker.marker} className="grid gap-1">
          <PanelRow
            label={
              <button
                type="button"
                onClick={() => setOpenMarker(isOpen ? null : marker.marker)}
                aria-expanded={isOpen}
                className="truncate pl-2 text-left hover:text-app-fg"
              >
                {marker.value}
              </button>
            }
          >
            <span className="font-app-mono text-app-fg-subtle">
              {classes.length} {classes.length === 1 ? "utility" : "utilities"}
              {edited ? " · edited" : ""}
            </span>
          </PanelRow>

          {isOpen && (
            <div className="pl-2">
              <ul className="flex flex-wrap gap-1">
                {classes.map((utility) => (
                  <li key={utility}>
                    <span className="flex h-6 items-center gap-1 rounded-[var(--app-radius-chip)] bg-app-surface-sunken pr-1 pl-2 font-app-mono text-app-fg">
                      {utility}
                      <button
                        type="button"
                        aria-label={`Remove ${utility} from ${marker.value}`}
                        onClick={() =>
                          setMarker(
                            marker.marker,
                            classes.filter((entry) => entry !== utility),
                          )
                        }
                        className="text-app-fg-subtle hover:text-app-fg"
                      >
                        <IconX size={12} stroke={2} />
                      </button>
                    </span>
                  </li>
                ))}
              </ul>
              <MarkerAdd
                onAdd={(utility) => {
                  if (classes.includes(utility)) return;
                  setMarker(marker.marker, [...classes, utility]);
                }}
              />
              {edited && (
                <button
                  type="button"
                  onClick={() => resetMarker(marker.marker)}
                  className="mt-1 text-app-fg-subtle hover:text-app-fg"
                >
                  Reset to the style default
                </button>
              )}
            </div>
          )}
        </div>
      );
    });

  return (
    <>
      {(variants.length > 0 || variantSpec) && (
        <CompactRow label="Variant">
          <select
            aria-label="Variant"
            value={
              variantSpec
                ? String(demoValueOf(variantSpec))
                : variants.find((marker) => marker.value === variants[0]?.value)?.value ?? ""
            }
            onChange={(event) =>
              variantSpec
                ? setDemoProp("variant", event.target.value)
                : setOpenMarker(variants.find((marker) => marker.value === event.target.value)?.marker ?? null)
            }
            className="h-7 w-[120px] rounded-[var(--app-radius-md)] bg-app-surface-sunken px-1.5 text-app-fg outline-none"
          >
            {(variantSpec ? variantSpec.options : variants.map((marker) => marker.value)).map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </CompactRow>
      )}

      {(sizes.length > 0 || sizeSpec) && (
        <CompactRow label="Size">
          <select
            aria-label="Size"
            value={
              sizeSpec
                ? String(demoValueOf(sizeSpec))
                : sizes.find((marker) => marker.value === sizes[0]?.value)?.value ?? ""
            }
            onChange={(event) =>
              sizeSpec
                ? setDemoProp("size", event.target.value)
                : setOpenMarker(sizes.find((marker) => marker.value === event.target.value)?.marker ?? null)
            }
            className="h-7 w-[120px] rounded-[var(--app-radius-md)] bg-app-surface-sunken px-1.5 text-app-fg outline-none"
          >
            {(sizeSpec ? sizeSpec.options : sizes.map((marker) => marker.value)).map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </CompactRow>
      )}

      <CompactRow label="State">
        <select
          aria-label="State"
          value={forcedState}
          onChange={(event) => toggleState(event.target.value)}
          className="h-7 w-[120px] rounded-[var(--app-radius-md)] bg-app-surface-sunken px-1.5 text-app-fg outline-none"
        >
          <option value="">Default</option>
          {states.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
      </CompactRow>
      {states.length === 0 && <p className="text-app-fg-subtle">Its docs list no state attributes.</p>}

      <CompactRow label="Axis">
        <button
          type="button"
          onClick={() => setAxisDraft(axisDraft === null ? "" : null)}
          aria-expanded={axisDraft !== null}
          className="flex h-7 items-center gap-1 rounded-[var(--app-radius-md)] bg-app-surface-sunken px-2 text-app-fg hover:bg-app-surface-hover"
        >
          <IconPlus size={12} stroke={2} />
          Add axis
        </button>
      </CompactRow>
      {axisDraft !== null && (
        <>
          {/* shortcut: this clone's component rules are generated statically from the
             reference's bundle (scripts/extract-component-rules.mjs), so a new axis
             has nowhere durable to be written. The field validates for real; it just
             can't persist yet — upgrade once marker kinds can be created at runtime. */}
          <input
            value={axisDraft}
            onChange={(event) => setAxisDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setAxisDraft(null);
            }}
            aria-label="New axis name"
            placeholder="Axis name"
            className="h-7 min-w-0 w-full rounded-[var(--app-radius-md)] bg-app-surface-sunken px-2 text-app-fg outline-none placeholder:text-app-fg-subtle"
          />
          <p className="text-app-fg-subtle">
            {axisDraft.trim() ? "A created size axis is kept in its sizes, not here." : "Axis name is required."}
          </p>
        </>
      )}

      <button
        type="button"
        onClick={() => setManage((previous) => !previous)}
        aria-expanded={manage}
        className="h-7 w-full rounded-[var(--app-radius-md)] bg-app-surface-sunken text-app-fg hover:bg-app-surface-hover"
      >
        Manage variants
      </button>

      {manage && (
        <div className="grid gap-1 pt-1">
          {variants.length > 0 && (
            <PanelRow label="Variants">
              <span className="text-app-fg">{variants.length}</span>
            </PanelRow>
          )}
          {rows(variants)}
          {sizes.length > 0 && (
            <PanelRow label="Sizes">
              <span className="text-app-fg">{sizes.length}</span>
            </PanelRow>
          )}
          {rows(sizes)}
        </div>
      )}
    </>
  );
}

/** One class, with no white space — the reference's rule for a utility. */
function MarkerAdd({ onAdd }: { onAdd: (utility: string) => void }) {
  const [draft, setDraft] = useState("");

  const commit = () => {
    const utility = draft.trim();
    if (!utility || /\s/.test(utility)) return;
    onAdd(utility);
    setDraft("");
  };

  return (
    <div className="mt-1.5 flex gap-1">
      <input
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") commit();
        }}
        aria-label="Add a utility to this variant"
        placeholder="rounded-full"
        className="h-6 min-w-0 flex-1 rounded-[var(--app-radius-md)] bg-app-surface-sunken px-2 font-app-mono text-app-fg outline-none placeholder:text-app-fg-subtle"
      />
      <button
        type="button"
        onClick={commit}
        disabled={!draft.trim()}
        aria-label="Add utility to variant"
        className="grid size-6 shrink-0 place-items-center rounded-[var(--app-radius-md)] bg-app-accent text-app-accent-contrast disabled:opacity-40"
      >
        <IconPlus size={12} stroke={2} />
      </button>
    </div>
  );
}
