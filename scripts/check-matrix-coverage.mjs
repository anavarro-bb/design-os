// Every component that declares an axis must have a Matrix renderer, so a
// component gaining a variant cannot silently fall back to "No matrix yet".
import { execFileSync } from 'node:child_process';
import { writeFileSync, readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'matrix-coverage-'));
const classes = new URL('../src/lib/component-classes.ts', import.meta.url).pathname;
const registry = readFileSync(
  new URL('../src/components/preview/registry.ts', import.meta.url).pathname,
  'utf8',
);

// The registry imports React components, which this check cannot evaluate, so
// the renderer keys are read from its source instead.
const start = registry.indexOf('MATRIX_RENDERERS');
const block = start === -1 ? null : [null, registry.slice(registry.indexOf('{', start))];
if (!block) {
  console.error('FAIL could not find MATRIX_RENDERERS in registry.ts');
  process.exit(1);
}
const slugs = [...block[1].matchAll(/^ {2}"?([\w-]+)"?:\s*\(/gm)].map((match) => match[1]);

const entry = join(dir, 'check.ts');
writeFileSync(
  entry,
  `import { COMPONENT_CLASSES } from ${JSON.stringify(classes)};

const rendered = new Set(${JSON.stringify(slugs)});
const problems: string[] = [];

const withAxes = Object.entries(COMPONENT_CLASSES)
  .filter(([, entry]) => Object.keys(entry.groups).length > 0)
  .map(([name]) => name);

for (const slug of withAxes) {
  if (!rendered.has(slug)) problems.push("no matrix renderer for " + slug);
}
for (const slug of rendered) {
  if (!COMPONENT_CLASSES[slug]) problems.push(slug + " has a renderer but no cva");
}
if (withAxes.length < 14) problems.push("expected at least 14 components with axes, saw " + withAxes.length);

if (problems.length) { console.error("FAIL " + problems.join("; ")); process.exit(1); }
console.log("matrix coverage check passed: " + withAxes.length + " components declare an axis and every one has a renderer");
`,
);

execFileSync(process.execPath, ['--experimental-strip-types', entry], { stdio: 'inherit' });
