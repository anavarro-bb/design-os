"use client";

import { IconComponents, IconPointer } from "@tabler/icons-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useLayerSelection } from "@/lib/layer-selection";
import { previewDocument, previewFrame } from "@/lib/preview-frame";

type Layer = { id: string; name: string; depth: number; slot: string };

const LABELS: Record<string, string> = {
  "card-header": "Header",
  "card-title": "Title",
  "card-description": "Description",
  "card-content": "Content",
  "card-footer": "Footer",
  "card-action": "Action",
};

const titleize = (slot: string) =>
  LABELS[slot] ??
  slot.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");

/**
 * The layer tree is read from what actually rendered: every shadcn component
 * carries a data-slot, so the preview's DOM is the component tree.
 */
function readLayers(slug?: string): Layer[] {
  // One instance of the component, as the reference's panel shows it: its own
  // root slot and the slots nested inside it, not the demo's scaffolding.
  const preview = previewDocument();
  const root = slug
    ? (preview.querySelector<HTMLElement>(`.preview [data-slot="${slug}"]`)?.parentElement ??
      preview.querySelector(".preview"))
    : preview.querySelector(".preview");
  if (!root) return [];
  const layers: Layer[] = [];
  // The reference lists each layer of the component once, not once per instance
  // the demo happens to render: /components/button shows a single "Button" row
  // even though the demo paints a row of them.
  const seen = new Set<string>();
  const walk = (node: Element, depth: number) => {
    for (const child of Array.from(node.children)) {
      const slot = child.getAttribute("data-slot");
      if (slot) {
        const key = `${depth}:${slot}`;
        if (!seen.has(key)) {
          seen.add(key);
          const id = `${layers.length}-${slot}`;
          child.setAttribute("data-layer-id", id);
          layers.push({ id, name: titleize(slot), depth, slot });
        }
        // Later instances are still walked: one may nest a slot the first lacks.
        walk(child, depth + 1);
      } else {
        walk(child, depth);
      }
    }
  };
  walk(root, 0);
  return layers.slice(0, 200);
}

export function LayersPanel() {
  const pathname = usePathname();
  const [layers, setLayers] = useState<Layer[]>([]);
  // Selection is stored with the page it belongs to, so changing pages clears it
  // without writing state from an effect.
  const [selected, setSelected] = useState<{ path: string; id: string } | null>(null);
  const selectedId = selected?.path === pathname ? selected.id : null;

  const { select } = useLayerSelection();

  // Arrow-key movement between treeitems; selection stays on the button's own
  // native Enter/Space activation.
  const onTreeKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const items = Array.from(
      event.currentTarget.closest("ul")?.querySelectorAll<HTMLButtonElement>('[role="treeitem"]') ?? [],
    );
    const next = items[index + (event.key === "ArrowDown" ? 1 : -1)];
    next?.focus();
  };
  // "Open the component page": the reference derives layers there and nowhere
  // else, so a token page keeps its empty state instead of listing the demo.
  const onComponentPage = (pathname ?? "").startsWith("/components/");
  const slug = onComponentPage ? (pathname ?? "").split("/")[2] : undefined;
  const refresh = useCallback(
    () => setLayers(onComponentPage ? readLayers(slug) : []),
    [onComponentPage, slug],
  );

  useEffect(() => {
    const observer = new MutationObserver(() => refresh());
    // The rendered tree is the preview frame's document now, so that is the
    // one to watch: the chrome's <main> holds the iframe element and does not
    // mutate when the preview re-renders (switching Demo for Matrix, say).
    // The frame of the page navigated to publishes itself after this effect
    // runs, and previewDocument() is still this document until it does, so the
    // frame is re-resolved on every pass rather than captured once — picking
    // the live one, not the hidden frame the router left mounted on the page
    // navigated away from.
    let bound: HTMLIFrameElement | null = null;
    const watch = () => {
      const frame = previewFrame();
      if (frame !== bound) {
        bound?.removeEventListener("load", watch);
        frame?.addEventListener("load", watch);
        bound = frame;
      }
      const preview = previewDocument();
      const root = preview === document ? document.querySelector("main") : preview.body;
      if (!root) return;
      observer.disconnect();
      observer.observe(root, { childList: true, subtree: true });
      refresh();
    };
    watch();
    const id = window.setTimeout(watch, 60);
    return () => {
      window.clearTimeout(id);
      bound?.removeEventListener("load", watch);
      observer.disconnect();
    };
  }, [pathname, refresh]);

  return (
    <section
      aria-label="Component layers"
      className="flex h-full min-h-0 flex-col border-t border-app-line bg-app-surface"
    >
      {/* The reference's heading carries no layer count. */}
      <h2 className="flex h-8 shrink-0 items-center px-[var(--app-section-pad-x)] font-[var(--app-weight-strong)] text-app-fg">
        Component Layers
      </h2>

      {layers.length === 0 ? (
        <div className="grid min-h-0 flex-1 place-items-center px-6 text-center">
          <div>
            <IconPointer size={16} stroke={1.75} className="mx-auto text-app-fg-subtle" />
            <p className="mt-2 font-[var(--app-weight-strong)] text-app-fg">
              Open the component page
            </p>
            <p className="mt-1 text-app-fg-subtle">
              Select the component page from the panel above to edit the component layers.
            </p>
          </div>
        </div>
      ) : (
        <ul role="tree" aria-label="Component layers" className="min-h-0 flex-1 overflow-y-auto px-1 pb-2">
          {layers.map((layer, index) => {
            const isSelected = selectedId === layer.id;
            const isTabbable = selectedId ? isSelected : index === 0;
            return (
              <li key={layer.id} role="none">
                <button
                  type="button"
                  onClick={() => {
                    setSelected({ path: pathname, id: layer.id });
                    const element = previewDocument().querySelector<HTMLElement>(
                      `[data-layer-id="${layer.id}"]`,
                    );
                    select({
                      id: layer.id,
                      name: layer.name,
                      slot: layer.slot,
                      tag: element?.tagName.toLowerCase() ?? "div",
                      classes: element ? element.className.split(/\s+/).filter(Boolean) : [],
                    });
                  }}
                  onKeyDown={(event) => onTreeKeyDown(event, index)}
                  role="treeitem"
                  aria-level={layer.depth + 1}
                  aria-selected={isSelected}
                  tabIndex={isTabbable ? 0 : -1}
                  style={{ paddingInlineStart: `${8 + layer.depth * 14}px` }}
                  className={`flex h-7 w-full items-center gap-2 rounded-[var(--app-radius-md)] pr-2 text-left ${
                    isSelected
                      ? "bg-app-surface-active text-app-fg-selected"
                      : "text-app-fg-muted hover:bg-app-surface-hover hover:text-app-fg"
                  }`}
                >
                  <IconComponents size={14} stroke={1.75} className="shrink-0 text-app-fg-subtle" />
                  <span className="truncate">{layer.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
