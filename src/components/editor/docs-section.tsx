import type { ReactNode } from "react";

/** A documentation section on the canvas: title, one-line rationale, content. */
export function DocsSection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3">
      <header>
        <h2
          className="text-app-ui-lg leading-app-ui-lg font-[var(--app-weight-strong)] text-app-fg"
          title="Hover the section title to read this. Nothing explanatory is drawn on the panel itself."
        >
          {title}
        </h2>
        <p className="mt-1 max-w-[var(--app-page-w-reading)] text-app-fg-muted">{description}</p>
      </header>
      {children}
    </section>
  );
}

/** A specimen card: the visual on top, a mono caption strip underneath. */
export function SpecCard({
  caption,
  children,
  className = "",
}: {
  caption: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <figure
      className={`overflow-hidden rounded-[var(--app-radius-lg)] border border-app-line bg-app-surface ${className}`}
    >
      <div className="grid min-h-24 place-items-center overflow-hidden bg-app-surface-sunken">
        {children}
      </div>
      <figcaption className="border-t border-app-line px-3 py-2 font-app-mono text-app-fg-muted">
        {caption}
      </figcaption>
    </figure>
  );
}

export function DocsPage({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-[var(--app-page-w-table)] flex-col gap-8 px-[var(--app-section-pad-x)] py-6">
      {children}
    </div>
  );
}
