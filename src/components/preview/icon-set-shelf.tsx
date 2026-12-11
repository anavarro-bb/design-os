"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  HUGEICONS_GLYPHS,
  PHOSPHOR_GLYPHS,
  REMIXICON_GLYPHS,
  TABLER_GLYPHS,
} from "@/lib/icon-registry";
import { conceptOf, swapsFor } from "@/lib/icon-swap";

type TablerGlyph = ComponentType<{ stroke?: number; className?: string }>;
type WeightGlyph = ComponentType<{ weight?: string; className?: string }>;
type PlainGlyph = ComponentType<{ className?: string }>;

/** One glyph of the chosen set, drawn the way the Icons page draws it: each
 *  package has its own prop for weight or stroke, and Hugeicons ships icon
 *  data rather than components. */
function Glyph({
  set,
  name,
  weight,
  stroke,
}: {
  set: string;
  name: string;
  weight: string;
  stroke: number;
}) {
  if (set === "tabler") {
    const Icon = TABLER_GLYPHS[name] as TablerGlyph | undefined;
    return Icon ? <Icon stroke={stroke} /> : null;
  }
  if (set === "hugeicons") {
    const data = HUGEICONS_GLYPHS[name];
    return data ? <HugeiconsIcon icon={data as never} strokeWidth={stroke} /> : null;
  }
  if (set === "phosphor") {
    // Phosphor has no stroke width; the system picks a weight instead.
    const Icon = PHOSPHOR_GLYPHS[name] as WeightGlyph | undefined;
    return Icon ? <Icon weight={weight} /> : null;
  }
  if (set === "remixicon") {
    // Remix Icon draws filled and line variants, so the name carries the weight.
    const Icon = REMIXICON_GLYPHS[name] as PlainGlyph | undefined;
    return Icon ? <Icon /> : null;
  }
  return null;
}

/** The glyph as a mask over the svg the preview already drew: its own paths are
 *  hidden and the box is painted in currentColor through the chosen set's
 *  outline, so the colour, size and opacity the system drives still apply. The
 *  mask's alpha keeps Phosphor's duotone tones. */
function maskRule(token: string, glyph: SVGElement): string {
  const markup = glyph.outerHTML.includes("xmlns")
    ? glyph.outerHTML
    : glyph.outerHTML.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
  const uri = `url("data:image/svg+xml,${encodeURIComponent(markup)}")`;
  return (
    `.preview svg.${token}>*{display:none}` +
    `.preview svg.${token}{background-color:currentColor;` +
    `-webkit-mask:${uri} center/contain no-repeat;mask:${uri} center/contain no-repeat}`
  );
}

/**
 * The chosen icon set, reaching the preview's own glyphs.
 *
 * `system.icons` fed nothing but the Icons page's comparison grid: the set was
 * stored and every glyph on the canvas stayed lucide's, because the registry's
 * components import lucide directly and this clone may not edit them.
 *
 * So the set's glyph is rendered once here, hidden, and masked over the glyph
 * the preview drew. Nothing React rendered is modified — the only writes are
 * this component's own stylesheet — which matters: rewriting those svgs in
 * place broke hydration on the streamed /overview and /style frames (React
 * error #418, measured), and a stylesheet also covers an icon that mounts
 * later without having to watch for it.
 *
 * Mounted only when the set is not lucide (see system-style.tsx), and loaded
 * on demand: the 940-glyph registry has no business in the default bundle.
 *
 * shortcut: only the 192 concepts the registry maps across sets can be
 * swapped — a glyph outside that table has no counterpart and stays lucide's.
 * Upgrade by widening icon-sets-manifest.ts, which is generated. A masked
 * glyph is painted in one colour, so a multi-colour illustration could not be
 * swapped this way; icons here are currentColor already.
 */
export default function IconSetShelf({
  set,
  weight,
  stroke,
}: {
  set: string;
  weight: string;
  stroke: number;
}) {
  const shelf = useRef<HTMLDivElement>(null);
  const [rules, setRules] = useState("");
  const swaps = swapsFor(set);

  useEffect(() => {
    const root = shelf.current;
    if (!root) return;
    // Only the glyphs this document actually draws get a rule, so the
    // stylesheet stays a few kB instead of the whole 192-concept table.
    const seen = new Set<string>();
    let css = "";

    const build = () => {
      let added = false;
      for (const svg of document.querySelectorAll<SVGElement>(".preview svg.lucide")) {
        for (const token of (svg.getAttribute("class") ?? "").split(/\s+/)) {
          if (!token.startsWith("lucide-") || seen.has(token) || !conceptOf(token)) continue;
          const glyph = root.querySelector<SVGElement>(`[data-glyph="${token}"] svg`);
          if (!glyph) continue;
          seen.add(token);
          css += maskRule(token, glyph);
          added = true;
        }
      }
      if (added) setRules(css);
    };

    setRules("");
    build();
    // A glyph this page had not drawn yet — a popup's chevron, the Matrix view
    // replacing the demo — needs its rule as well. Reading is all this does.
    let queued = 0;
    const observer = new MutationObserver(() => {
      if (queued) return;
      queued = requestAnimationFrame(() => {
        queued = 0;
        build();
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      if (queued) cancelAnimationFrame(queued);
    };
  }, [set, weight, stroke]);

  return (
    <>
      <div ref={shelf} hidden aria-hidden>
        {swaps.map(({ token, name }) => (
          <span key={token} data-glyph={token}>
            <Glyph set={set} name={name} weight={weight} stroke={stroke} />
          </span>
        ))}
      </div>
      {/* Generated from the rendered glyphs above, not from user input. */}
      <style dangerouslySetInnerHTML={{ __html: rules }} />
    </>
  );
}
