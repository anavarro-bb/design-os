import {
  PROBLOCK_CATEGORIES,
  PROBLOCK_ENTRIES,
  PROBLOCK_GROUPS,
} from "./problocks-manifest";

export type BlockDef = {
  /** The reference's own block name, e.g. "hero-section-3". */
  id: string;
  name: string;
  pro?: boolean;
};

const entryByName = new Map(PROBLOCK_ENTRIES.map((entry) => [entry.name, entry]));

const categoryKey = (group: string, category: string) => `${group}/${category}`;

const categoryIndex = new Map(
  PROBLOCK_CATEGORIES.map((category) => [categoryKey(category.group, category.id), category]),
);

/** Every block the reference lists for a category, with its real Pro gating. */
export function blocksFor(group: string, category: string): BlockDef[] {
  const found = categoryIndex.get(categoryKey(group, category));
  if (!found) return [];
  return found.blocks.map((name) => {
    const entry = entryByName.get(name);
    return { id: name, name: entry?.title ?? name, pro: entry ? !entry.free : false };
  });
}

/**
 * Component keys to try for a block. The reference names blocks in several
 * shapes — "hero-section-3", "card-7", "testimonials-section-2" — while the
 * components here are implemented as "hero-3", "cards-7", "testimonial-2". This
 * resolves the spellings instead of renaming every file.
 */
export function componentKeysFor(id: string): string[] {
  const bases = [id, id.replace("-section", "")];
  const keys = new Set<string>();
  for (const base of bases) {
    keys.add(base);
    const match = /^(.*)-(\d+)$/.exec(base);
    if (!match) continue;
    const [, prefix, index] = match;
    keys.add(`${prefix}-${index}`);
    keys.add(`${prefix}s-${index}`);
    keys.add(`${prefix.replace(/s$/, "")}-${index}`);
  }
  return [...keys];
}

export const isKnownCategory = (group: string, category: string) =>
  categoryIndex.has(categoryKey(group, category));

export const allCategoryParams = () =>
  PROBLOCK_CATEGORIES.map((category) => ({ group: category.group, category: category.id }));

export const groupLabel = (group: string) =>
  PROBLOCK_GROUPS.find((entry) => entry.id === group)?.label ?? group;

export const categoryLabel = (group: string, category: string) =>
  categoryIndex.get(categoryKey(group, category))?.label ?? category;
