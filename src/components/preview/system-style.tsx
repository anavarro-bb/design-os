"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { applyMarkerOverrides } from "@/lib/marker-classes";
import { documentReady, whenDocumentReady } from "@/lib/preview-ready";
import { systemVars, useSystem } from "@/lib/system-store";

/** The chosen set's 940 glyphs are loaded only by a system that asks for one
 *  that is not lucide, which is what the components already render. */
const IconSetShelf = dynamic(() => import("./icon-set-shelf"), { ssr: false });

const declarations = (vars: Record<string, string>) =>
  Object.entries(vars)
    .map(([token, value]) => `${token}:${value};`)
    .join("");

/**
 * The edited system as scoped CSS rather than inline styles: inline custom
 * properties cannot be theme-scoped, so they would override the dark rules in
 * preview-theme.css. This keeps light and dark separate, and the preview-light /
 * preview-dark pins keep working.
 *
 * It also applies the three parts of the system that are not custom properties:
 * the control scale, which the registry's components spell as static h-7/h-8/h-9
 * Tailwind classes; the Utilities tab's marker overrides, which are class lists
 * and so have to reach the rendered elements themselves; and the icon set,
 * which replaces the glyph each lucide svg drew. All three run in whichever
 * document this is mounted in — the preview frame's, or the chrome's own for
 * the `.preview` specimens the docs pages render inline.
 */
export function SystemStyle() {
  const { system } = useSystem();

  const light = declarations(systemVars(system, "light"));
  const dark = declarations(systemVars(system, "dark"));

  const markers = system.markers;
  useEffect(() => {
    const apply = () => applyMarkerOverrides(document, markers);
    const cancel = whenDocumentReady(apply);
    if (Object.keys(markers).length === 0) return cancel;
    // Anything that mounts after that first pass — a Select's popup, the
    // Matrix view replacing the demo — has to be caught as well. With no
    // override set there is nothing to re-apply, so nothing is observed:
    // the default system costs no observer at all.
    let queued = 0;
    const observer = new MutationObserver(() => {
      if (queued) return;
      queued = requestAnimationFrame(() => {
        queued = 0;
        // Before the document is complete this is hydration's own work;
        // whenDocumentReady's pass covers everything standing at that point.
        if (documentReady()) apply();
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      cancel();
      observer.disconnect();
      if (queued) cancelAnimationFrame(queued);
    };
  }, [markers]);

  return (
    <>
      {system.icons !== "lucide" && (
        <IconSetShelf
          set={system.icons}
          weight={system.phosphorWeight}
          stroke={system.iconStroke}
        />
      )}
        <style
        // The rules are generated from the system's own values, not user input.
        dangerouslySetInnerHTML={{
          __html:
            `.preview{${light}}.preview-dark,.shell-dark .preview:not(.preview-light){${dark}}` +
            // Icon libraries mark their own svgs (lucide, tabler-icon), so the
            // system's icon settings reach every preview icon without touching
            // chart or illustration svgs.
            // :where() keeps these at zero specificity, so a component's own
            // font-weight or leading-* utility still wins.
            `:where(.preview){font-weight:var(--font-weight-base);line-height:var(--line-height-base);}` +
            `.preview svg.lucide,.preview svg.tabler-icon,.preview svg[data-icon-set]{width:var(--icon-size);height:var(--icon-size);stroke-width:var(--icon-stroke-width);opacity:var(--icon-opacity);color:var(--icon-color);}` +
            // The control scale: buttons, inputs and selects at the three sizes
            // CONTROL_STEPS names. The components spell those heights as h-7 /
            // h-8 / h-9, so the class is what each rule matches on — a height an
            // inspector edit replaced matches nothing here and is left alone.
            `.preview [data-slot="button"].h-7,.preview [data-slot="select-trigger"][data-size="sm"]{height:var(--control-h-sm);}` +
            `.preview [data-slot="button"].h-8,.preview [data-slot="input"],.preview [data-slot="select-trigger"][data-size="default"]{height:var(--control-h);}` +
            `.preview [data-slot="button"].h-9{height:var(--control-h-lg);}` +
            // The icon sizes stay square.
            `.preview [data-slot="button"].size-7{width:var(--control-h-sm);height:var(--control-h-sm);}` +
            `.preview [data-slot="button"].size-8{width:var(--control-h);height:var(--control-h);}` +
            `.preview [data-slot="button"].size-9{width:var(--control-h-lg);height:var(--control-h-lg);}`,
          }}
        />
    </>
  );
}
