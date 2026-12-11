// Self-check for the icon-set swap: a glyph in the preview is identified only
// by the class lucide puts on it, so the swap table has to be keyed by that
// class exactly as lucide emits it — one wrong key and the chosen set silently
// stops reaching that glyph, and the page shows two sets at once.
import { execFileSync } from 'node:child_process';
import { writeFileSync, readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'icon-swap-'));
const manifest = new URL('../src/lib/icon-sets-manifest.ts', import.meta.url).pathname;

// Node's type-stripping loader resolves relative imports literally.
const libPath = join(dir, 'icon-swap.ts');
writeFileSync(
  libPath,
  readFileSync(new URL('../src/lib/icon-swap.ts', import.meta.url).pathname, 'utf8').replace(
    '"./icon-sets-manifest"',
    JSON.stringify(manifest),
  ),
);

const entry = join(dir, 'check.ts');
writeFileSync(
  entry,
  `import { conceptOf, swapsFor } from ${JSON.stringify(libPath)};

const problems: string[] = [];
const is = (label: string, got: unknown, want: unknown) => {
  const a = JSON.stringify(got);
  const b = JSON.stringify(want);
  if (a !== b) problems.push(label + ': ' + a + ' is not ' + b);
};

// The class lucide really puts on the svg is the key the table is read with.
const concept = conceptOf('lucide-arrow-right');
if (!concept) problems.push('lucide-arrow-right resolves to no concept');
else {
  is('concept', concept.concept, 'ArrowRight');
  is('tabler name', concept.names.tabler, 'IconArrowRight');
  is('phosphor name', concept.names.phosphor, 'ArrowRightIcon');
}

// Glyphs lucide has renamed: the export name kebab-cased is not the class it
// emits, so these are exactly the keys a derived table got wrong.
is('renamed glyph', conceptOf('lucide-trash')?.names.tabler, 'IconTrash');
is('the spinner', conceptOf('lucide-loader-circle')?.names.phosphor, 'SpinnerIcon');
is('the export name is not a class', conceptOf('lucide-trash2'), undefined);
is('an unmapped glyph stays lucide', conceptOf('lucide-not-a-glyph'), undefined);

// Glyphs the reference's own concepts never covered, derived and verified
// against the packages' real exports.
is('a derived glyph', conceptOf('lucide-piggy-bank')?.names.phosphor, 'PiggyBankIcon');
is('a derived glyph, other set', conceptOf('lucide-chart-column')?.names.tabler, 'IconChartColumn');
// A set with no counterpart carries no name rather than a guessed one.
is('a real gap is empty', conceptOf('lucide-layers')?.names.tabler, undefined);

// lucide needs no swap; every other installed set swaps what it can draw.
is('lucide swaps nothing', swapsFor('lucide').length, 0);
const tabler = swapsFor('tabler');
if (tabler.length < 200) problems.push('tabler swaps only ' + tabler.length + ' glyphs');
const arrow = tabler.find((swap) => swap.token === 'lucide-arrow-right');
is('a swap carries the set\\'s own name', arrow?.name, 'IconArrowRight');
for (const set of ['phosphor', 'remixicon', 'hugeicons']) {
  if (swapsFor(set).length < 200) problems.push(set + ' swaps only ' + swapsFor(set).length);
}
is('an unknown set swaps nothing', swapsFor('not-a-set').length, 0);

if (problems.length) {
  console.error('FAIL ' + problems.join('; '));
  process.exit(1);
}
console.log(
  'icon-swap check passed: tabler ' +
    swapsFor('tabler').length +
    ' / phosphor ' +
    swapsFor('phosphor').length +
    ' / remixicon ' +
    swapsFor('remixicon').length +
    ' / hugeicons ' +
    swapsFor('hugeicons').length +
    ' glyphs can stand in for one',
);
`,
);

execFileSync(process.execPath, ['--experimental-strip-types', entry], { stdio: 'inherit' });

// The table is generated from the preview's own lucide imports, so adding a
// glyph to a preview component without regenerating would leave it unswappable
// — which is the defect this table exists to close.
const { buildManifest } = await import('./extract-icon-sets.mjs');
if ((await buildManifest()) !== readFileSync('src/lib/icon-sets-manifest.ts', 'utf8')) {
  console.error(
    'FAIL src/lib/icon-sets-manifest.ts is stale: run `node scripts/extract-icon-sets.mjs` ' +
      'and `node scripts/extract-icon-registry.mjs`',
  );
  process.exit(1);
}
