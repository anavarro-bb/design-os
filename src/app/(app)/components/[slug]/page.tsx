import { notFound } from "next/navigation";
import { PreviewCanvas } from "@/components/preview/preview-canvas";
import { statesFor } from "@/lib/component-states";
import { COMPONENTS } from "@/lib/nav";

export function generateStaticParams() {
  return COMPONENTS.map((slug) => ({ slug }));
}

export default async function ComponentPage({ params }: PageProps<"/components/[slug]">) {
  const { slug } = await params;
  if (!(COMPONENTS as readonly string[]).includes(slug)) notFound();

  const states = statesFor(slug);

  return (
    <div aria-label="Design system preview">
      {/* The canvas itself renders in the preview frame — see
          src/app/frame/components/[slug]/page.tsx. */}
      <PreviewCanvas src={`/frame/components/${slug}`} />

      <section
        aria-label="Design system sections"
        className="mx-auto max-w-[var(--app-page-w-table)] px-10 pb-10"
      >
        <h2 className="font-[var(--app-weight-strong)] text-app-fg">States</h2>
        {states.length === 0 ? (
          <p className="text-app-fg-subtle">Its docs list no state attributes.</p>
        ) : (
          <ul className="flex flex-wrap gap-1">
            {states.map((state) => (
              <li
                key={state}
                className="rounded-[var(--app-radius-chip)] bg-app-surface-sunken px-2 py-0.5 font-app-mono text-app-fg"
              >
                {state}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
