// Regenerates src/lib/icon-sets-manifest.ts from the captured reference data.
// The reference maps one icon concept across every set it supports.
//
// It also builds the preview's swap table. The reference's concepts cover only
// part of the lucide vocabulary this clone actually draws, so switching the set
// left some glyphs lucide's and a page showed two sets at once. Every lucide
// glyph the preview can render is resolved here: by the reference where it has
// an entry, otherwise by deriving the other sets' spelling from lucide's own
// name and aliases and checking it against the installed package's real
// exports. A derived name the package does not export is dropped, never
// guessed, so a set that genuinely lacks a counterpart stays a recorded gap.
//
// Keyed by the class lucide actually puts on the svg, read from a render
// rather than kebab-cased from the export name: lucide renames and aliases
// (Trash2Icon -> lucide-trash, Loader2Icon -> lucide-loader-circle), so a
// derived key silently matched nothing for 8 of the reference's own concepts.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const PACKAGES = {
  tabler: '@tabler/icons-react',
  hugeicons: '@hugeicons/core-free-icons',
  phosphor: '@phosphor-icons/react',
  remixicon: '@remixicon/react',
};

/** Only what renders inside .preview can be swapped (see icon-set-shelf.tsx);
 *  the chrome's own icons are never touched, so they need no counterpart. */
const PREVIEW_DIRS = ['src/app/frame', 'src/components/preview', 'src/components/ui'];

/** How each package spells one concept. First name the package exports wins. */
const SHAPES = {
  tabler: (p) => [`Icon${p}`],
  hugeicons: (p) => [`${p}Icon`, `${p}01Icon`, `${p}02Icon`, `${p}03Icon`],
  phosphor: (p) => [`${p}Icon`],
  remixicon: (p) => [`Ri${p}Line`, `Ri${p}`, `Ri${p}2Line`, `Ri${p}Fill`],
};

/** Words that flip a glyph's meaning, so dropping one would draw a lie:
 *  image-off must not generalise to "image", lock-open not to "lock". */
const INVERTING = new Set([
  'off', 'x', 'slash', 'minus', 'broken', 'open', 'unlock', 'mute', 'hidden', 'no', 'cancel',
]);

const pascal = (words) => words.map((w) => w[0].toUpperCase() + w.slice(1)).join('');

/** Spellings of the same concept: as written, singular/plural, and the word
 *  orders the other sets prefer (arrow-down-right vs arrow-right-down). */
function variants(words) {
  const last = words.at(-1);
  const out = [words, [...words.slice(0, -1), last.endsWith('s') ? last.slice(0, -1) : `${last}s`]];
  if (words.length > 1) out.push([...words].reverse());
  if (words.length > 2) out.push([...words.slice(0, -2), words.at(-1), words.at(-2)]);
  return out;
}

const firstExport = (exports, set, wordSets) => {
  for (const words of wordSets)
    for (const variant of variants(words))
      for (const name of SHAPES[set](pascal(variant))) if (exports.has(name)) return name;
  return null;
};

/** The set's name for a concept named by lucide's class tokens. Exact where the
 *  set draws the same thing; otherwise the same family one step less specific
 *  (file-json -> file), which keeps the page on one set instead of mixing. */
function resolve(exports, set, tokens) {
  const wordSets = tokens.map((token) => token.split('-'));
  const exact = firstExport(exports, set, wordSets);
  if (exact) return { name: exact, exact: true };
  const longest = Math.max(...wordSets.map((words) => words.length));
  for (let keep = longest - 1; keep >= 1; keep -= 1) {
    const trimmed = wordSets
      .filter((w) => w.length > keep && !w.slice(keep).some((word) => INVERTING.has(word)))
      .map((w) => w.slice(0, keep));
    if (!trimmed.length) continue;
    const family = firstExport(exports, set, trimmed);
    if (family) return { name: family, exact: false };
  }
  return null;
}

/** Every lucide glyph the preview imports by name. */
function previewGlyphs() {
  const names = new Set();
  for (const dir of PREVIEW_DIRS) {
    for (const entry of readdirSync(dir, { recursive: true, withFileTypes: true })) {
      if (!entry.isFile() || !/\.tsx?$/.test(entry.name)) continue;
      const source = readFileSync(join(entry.parentPath, entry.name), 'utf8');
      const imports = /import\s*(?:type\s*)?\{([^}]*)\}\s*from\s*["']lucide-react["']/g;
      let match;
      while ((match = imports.exec(source)))
        for (const part of match[1].split(',')) {
          const name = part.trim().split(/\s+as\s+/)[0].trim();
          if (name) names.add(name);
        }
    }
  }
  return [...names].sort();
}

export async function buildManifest() {
  const map = JSON.parse(readFileSync('.reference/icon-map.json', 'utf8'));
  const sets = JSON.parse(readFileSync('.reference/icon-sets.json', 'utf8'));
  const concepts = Object.entries(map).map(([concept, names]) => ({ concept, names }));
  if (concepts.length < 100) throw new Error(`unexpected concept count: ${concepts.length}`);
  const setNames = Object.keys(sets);

  const lucide = await import('lucide-react');
  const exports = {};
  for (const [set, pkg] of Object.entries(PACKAGES)) exports[set] = new Set(Object.keys(await import(pkg)));

  /** The lucide-* classes an svg of this glyph carries: its own name first,
   *  then the aliases, each a spelling the other sets may use. */
  const tokensOf = (name) => {
    const Glyph = lucide[name];
    if (!Glyph) throw new Error(`lucide-react does not export ${name}`);
    const className = (renderToStaticMarkup(createElement(Glyph)).match(/class="([^"]*)"/) ?? [])[1] ?? '';
    return className
      .split(/\s+/)
      .filter((token) => token.startsWith('lucide-'))
      .map((token) => token.slice('lucide-'.length));
  };

  // The reference's own concepts first: they come from the real app and are the
  // source of truth wherever they exist.
  const swaps = new Map();
  const seen = new Map();
  for (const { concept, names } of concepts) {
    if (!names.lucide) continue;
    const tokens = tokensOf(names.lucide);
    for (const token of tokens) if (!seen.has(token)) seen.set(token, tokens[0]);
    if (!swaps.has(tokens[0])) swaps.set(tokens[0], { token: `lucide-${tokens[0]}`, concept, names });
  }

  // Then every preview glyph the reference does not reach.
  const audit = Object.fromEntries(Object.keys(PACKAGES).map((set) => [set, { exact: 0, family: [], gap: [] }]));
  for (const glyph of previewGlyphs()) {
    const tokens = tokensOf(glyph);
    if (tokens.some((token) => seen.has(token))) continue;
    for (const token of tokens) seen.set(token, tokens[0]);
    // No lucide name: the token already identifies the glyph, and the Icons
    // page's lucide column comes from ICON_CONCEPTS, so naming it here would
    // only pull 73 more lucide modules into the registry's bundle.
    const names = {};
    for (const set of Object.keys(PACKAGES)) {
      const hit = resolve(exports[set], set, tokens);
      if (!hit) audit[set].gap.push(glyph);
      else {
        names[set] = hit.name;
        if (hit.exact) audit[set].exact += 1;
        else audit[set].family.push(`${glyph}>${hit.name}`);
      }
    }
    swaps.set(tokens[0], { token: `lucide-${tokens[0]}`, concept: pascal(tokens[0].split('-')), names });
  }

  const note = Object.entries(audit)
    .map(
      ([set, { exact, family, gap }]) =>
        ` *  ${set}: ${exact} exact, ${family.length} one step less specific (${family.join(' ') || 'none'}),\n` +
        ` *    ${gap.length} with no counterpart, left lucide's (${gap.join(' ') || 'none'}).`,
    )
    .join('\n');

  return `/* GENERATED by scripts/extract-icon-sets.mjs - do not edit by hand. */

export type IconConcept = { concept: string; names: Record<string, string> };

/** One lucide glyph the preview draws, keyed by the class lucide puts on its
 *  svg, with the name every installed set draws it under. */
export type IconSwap = IconConcept & { token: string };

/** Every set the reference can target. */
export const ICON_SETS: string[] = ${JSON.stringify(setNames)};

/** The sets this clone ships a package for, so a glyph actually renders:
 *  lucide-react, @tabler/icons-react, @hugeicons/core-free-icons (through
 *  @hugeicons/react), @phosphor-icons/react and @remixicon/react. */
export const INSTALLED_ICON_SETS = ${JSON.stringify(setNames)} as const;

export const ICON_CONCEPTS: IconConcept[] = ${JSON.stringify(concepts)};

/** The reference's concepts plus every other lucide glyph the preview renders,
 *  resolved against each package's real exports:
${note}
 */
export const ICON_SWAPS: IconSwap[] = ${JSON.stringify([...swaps.values()])};
`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const text = await buildManifest();
  writeFileSync('src/lib/icon-sets-manifest.ts', text);
  const swaps = JSON.parse(text.match(/ICON_SWAPS: IconSwap\[\] = (\[[\s\S]*?\]);/)[1]);
  const per = Object.keys(PACKAGES)
    .map((set) => `${set} ${swaps.filter((swap) => swap.names[set]).length}`)
    .join(', ');
  console.log(
    `icon-sets-manifest.ts written: ${JSON.parse(text.match(/ICON_CONCEPTS: IconConcept\[\] = (\[[\s\S]*?\]);/)[1]).length} concepts, ` +
      `${swaps.length} swappable glyphs (${per})`,
  );
}
