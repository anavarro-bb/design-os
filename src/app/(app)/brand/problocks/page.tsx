"use client";

import Link from "next/link";
import { DocsPage, DocsSection } from "@/components/editor/docs-section";
import { PROBLOCK_CATEGORIES, PROBLOCK_GROUPS } from "@/lib/problocks-manifest";
import { blocksFor } from "@/lib/problocks";

/** ProBlocks styles: what the library ships, group by group. */
export default function ProBlocksStylesPage() {
  return (
    <DocsPage>
      <DocsSection
        title="ProBlocks styles"
        description="On ProBlocks pages, pick Desktop, Tablet or Mobile at the top to style each size."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {PROBLOCK_GROUPS.map((group) => {
            const categories = PROBLOCK_CATEGORIES.filter(
              (category) => category.group === group.id,
            );
            const blocks = categories.reduce((total, category) => total + category.blocks.length, 0);
            return (
              <section
                key={group.id}
                className="rounded-[var(--app-radius-lg)] border border-app-line bg-app-surface"
              >
                <header className="flex items-baseline justify-between border-b border-app-line px-4 py-3">
                  <h3 className="font-[var(--app-weight-strong)] text-app-fg">{group.label}</h3>
                  <span className="text-app-fg-subtle">
                    {categories.length} categories · {blocks} blocks
                  </span>
                </header>
                <ul className="divide-y divide-app-line-subtle">
                  {categories.map((category) => {
                    const entries = blocksFor(group.id, category.id);
                    const free = entries.filter((entry) => !entry.pro).length;
                    return (
                      <li key={category.id}>
                        <Link
                          href={`/brand/problocks/${group.id}/${category.id}`}
                          className="flex items-center justify-between px-4 py-1.5 hover:bg-app-surface-hover"
                        >
                          <span className="text-app-fg">{category.label}</span>
                          <span className="font-app-mono text-app-fg-subtle">
                            {entries.length} · {free} free
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </DocsSection>

      <DocsSection
        title="Zoom"
        description="The canvas's whole width in view. On ProBlocks, the block fitted to the column."
      >
        <p className="rounded-[var(--app-radius-lg)] border border-app-line bg-app-surface px-4 py-3 text-app-fg-muted">
          The page at its real size. On ProBlocks, the block at its real width.
        </p>
      </DocsSection>
    </DocsPage>
  );
}
