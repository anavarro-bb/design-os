import { notFound } from "next/navigation";
import { BlockCanvas } from "@/components/preview/block-canvas";
import { NoBlocksEmpty } from "@/components/shell/empty-states";
import { BLOCK_COMPONENTS } from "@/components/preview/blocks/registry";
import {
  allCategoryParams, blocksFor, categoryLabel, componentKeysFor, isKnownCategory,
} from "@/lib/problocks";

/** Every category the reference lists, so none of them 404. */
export function generateStaticParams() {
  return allCategoryParams();
}

export default async function ProBlockCategoryPage({
  params,
}: PageProps<"/brand/problocks/[group]/[category]">) {
  const { group, category } = await params;
  if (!isKnownCategory(group, category)) notFound();

  const blocks = blocksFor(group, category);

  if (blocks.length === 0) {
    return (
      <div className="p-[var(--app-section-pad-x)]">
        <NoBlocksEmpty />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-[var(--app-section-pad-x)]">
      {blocks.map((block) => {
        const key = componentKeysFor(block.id).find((candidate) => BLOCK_COMPONENTS[candidate]);
        const Block = key ? BLOCK_COMPONENTS[key] : undefined;

        if (!Block) {
          return (
            <section key={block.id} className="flex flex-col gap-2">
              <h2 className="px-1 font-[var(--app-weight-strong)] text-app-fg">{block.name}</h2>
              <div className="grid min-h-28 place-items-center rounded-[var(--app-radius-popup)] border border-dashed border-app-line bg-app-surface px-4 text-center">
                <p className="text-app-fg-subtle">
                  {categoryLabel(group, category)} ships this block; it is not installed in this
                  system.
                </p>
              </div>
            </section>
          );
        }

        return (
          <BlockCanvas key={block.id} name={block.name} pro={block.pro}>
            <Block />
          </BlockCanvas>
        );
      })}
    </div>
  );
}
