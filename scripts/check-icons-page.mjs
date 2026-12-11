// Self-check for the Icons page: every concept the manifest carries must be
// shown, and an installed set's name must actually resolve to a real export,
// so an icon cannot silently go missing.
import { execFileSync } from 'node:child_process';
import { writeFileSync, readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';


const manifestPath = new URL('../src/lib/icon-sets-manifest.ts', import.meta.url).pathname;
const pagePath = new URL('../src/app/(app)/icons/page.tsx', import.meta.url).pathname;
const page = readFileSync(pagePath, 'utf8');

const dir = mkdtempSync(join(tmpdir(), 'icons-page-'));
const entry = join(dir, 'check.ts');
writeFileSync(
  entry,
  `import { ICON_CONCEPTS, ICON_SETS, ICON_SWAPS, INSTALLED_ICON_SETS } from ${JSON.stringify(manifestPath)};
console.log(JSON.stringify({ concepts: ICON_CONCEPTS, swaps: ICON_SWAPS, sets: ICON_SETS, installed: INSTALLED_ICON_SETS }));
`,
);

let manifest;
try {
  const out = execFileSync(process.execPath, ['--experimental-strip-types', entry], {
    encoding: 'utf8',
  });
  manifest = JSON.parse(out);
} finally {
  rmSync(dir, { recursive: true, force: true });
}

const problems = [];
const { concepts, swaps, sets, installed } = manifest;

if (concepts.length < 100) problems.push(`manifest has only ${concepts.length} concepts, expected ~192`);

// The page must iterate the full manifest for its "Across sets" table, not a
// truncated sample — a `.slice(` right before the `.map(` over ICON_CONCEPTS
// would silently hide concepts added to the manifest later.
if (/ICON_CONCEPTS\s*\.\s*slice\s*\(/.test(page)) {
  problems.push('page.tsx slices ICON_CONCEPTS before rendering — not every concept is shown');
}
if (!/ICON_CONCEPTS\.map\(/.test(page)) {
  problems.push('page.tsx does not map over the full ICON_CONCEPTS array');
}

// Every installed set must be wired to its real package. The imports live in
// src/lib/icon-registry.ts, not in the page: the page resolves a glyph by
// string, which defeats tree-shaking, so a namespace import would bundle the
// whole library (@hugeicons/core-free-icons is 14,890 exports). The registry
// names each glyph it needs, and the page renders from those maps.
const PACKAGES = {
  lucide: 'lucide-react',
  tabler: '@tabler/icons-react',
  hugeicons: '@hugeicons/core-free-icons',
  phosphor: '@phosphor-icons/react',
  remixicon: '@remixicon/react',
};
const registry = readFileSync('src/lib/icon-registry.ts', 'utf8');
for (const set of sets) {
  if (!installed.includes(set)) continue;
  const pkg = PACKAGES[set];
  if (!pkg) {
    problems.push(`no package is mapped for the installed set "${set}"`);
    continue;
  }
  if (!registry.includes(`from "${pkg}"`)) {
    problems.push(`icon-registry.ts does not import the installed set "${set}" from ${pkg}`);
  }
  if (!new RegExp(`${set.toUpperCase()}_GLYPHS`).test(page)) {
    problems.push(`page.tsx does not render the installed set "${set}" from its glyph map`);
  }
}
// A namespace import would undo the whole point of the registry.
for (const pkg of Object.values(PACKAGES)) {
  if (new RegExp(`import \\* as \\w+ from ["']${pkg.replace('/', '\\/')}["']`).test(page)) {
    problems.push(`page.tsx namespace-imports ${pkg}, which bundles every icon in it`);
  }
}
// The message still has to exist for a set that is not installed, even when
// every set currently is.
if (!page.includes('Not installed in this system.')) {
  problems.push('page.tsx has no "Not installed in this system." branch for an uninstalled set');
}

// For each installed set, every concept's name for that set must resolve to
// a real export — otherwise the row renders empty for a reason the manifest
// never flagged.
// Checked against the registry's source rather than by importing the packages:
// requiring them here would boot React in a bare node script, and the real
// invariant is that the name is imported BY NAME, which is a textual fact.
// scripts/extract-icon-registry.mjs regenerates the registry from the manifest,
// so a name the packages do not export fails at build time, not here.
let resolved = 0;
// The swap table extends the reference's concepts to the rest of the lucide
// vocabulary the preview draws, so its names must resolve too — otherwise a
// switched set renders nothing where it claimed a counterpart.
if (swaps.length < concepts.length) {
  problems.push(`swap table has ${swaps.length} glyphs, fewer than the ${concepts.length} concepts it extends`);
}
for (const { concept, names } of [...concepts, ...swaps]) {
  for (const set of installed) {
    const name = names[set];
    if (!name) continue;
    if (new RegExp(`\\b${name} as ${set}_${name}\\b`).test(registry)) resolved += 1;
    else problems.push(`${concept}: ${set} name "${name}" is not imported in icon-registry.ts`);
  }
}

if (problems.length) {
  console.error('FAIL ' + problems.join('; '));
  process.exit(1);
}
console.log(
  `icons-page check passed: ${concepts.length} concepts covered, ` +
    `${resolved} names resolve across ${installed.length} installed sets, ` +
    `each imported by name rather than by namespace`,
);
