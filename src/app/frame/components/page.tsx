import Link from "next/link";
import { ClientOnly } from "@/components/preview/client-only";
import { DEMOS } from "@/components/preview/registry";
import { COMPONENTS, titleize } from "@/lib/nav";

/** All components: every registry component previewed at a glance. The cards
 *  open their component page in the chrome, not inside this frame. */
export default function AllComponentsFrame() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {COMPONENTS.map((slug) => {
        const Demo = DEMOS[slug];
        return (
          <Link
            key={slug}
            href={`/components/${slug}`}
            target="_top"
            className="group bg-card text-card-foreground overflow-hidden rounded-xl border transition-colors hover:border-ring"
          >
            <div className="bg-muted/40 relative h-40 overflow-hidden">
              <div
                style={{ zoom: 0.62 }}
                className="pointer-events-none absolute inset-0 origin-top-left p-4"
              >
                <ClientOnly fallback={
                  <p className="text-app-fg-subtle">Loading your components…</p>
                }>
                  {Demo ? <Demo /> : null}
                </ClientOnly>
              </div>
              <div className="from-card absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t to-transparent" />
            </div>
            <div className="flex items-center justify-between px-3 py-2 text-sm">
              <span className="font-medium">{titleize(slug)}</span>
              <span className="text-muted-foreground font-mono text-xs">{slug}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
