// Self-check for the state reader: a component's states come from the variant
// prefixes on its own slot classes, and a component with none says so.
import { execFileSync } from 'node:child_process';
import { writeFileSync, readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'component-states-'));
const libPath = new URL('../src/lib/component-states.ts', import.meta.url).pathname;
const manifest = new URL('../src/lib/component-rules-manifest.ts', import.meta.url).pathname;
const classes = new URL('../src/lib/component-classes.ts', import.meta.url).pathname;

// Node's type-stripping loader resolves relative imports literally, so the
// manifest import is rewritten to its absolute path with the extension.
const lib = join(dir, 'component-states.ts');
writeFileSync(
  lib,
  readFileSync(libPath, 'utf8')
    .replace('"./component-rules-manifest"', JSON.stringify(manifest))
    .replace('"./component-classes"', JSON.stringify(classes)),
);

const entry = join(dir, 'check.ts');
writeFileSync(
  entry,
  `import { statesFor } from ${JSON.stringify(lib)};

const problems: string[] = [];
const accordion = statesFor('accordion');
if (!accordion.includes('aria-disabled')) problems.push('accordion is missing aria-disabled: ' + accordion.join(', '));
if (!accordion.includes('data-ending-style')) problems.push('accordion is missing data-ending-style');
if (accordion.some((state) => state.includes('/'))) problems.push('a group prefix leaked: ' + accordion.join(', '));
if (statesFor('not-a-component').length !== 0) problems.push('an unknown component reported states');
const button = statesFor('button');
for (const state of ['aria-invalid', 'disabled', 'focus-visible', 'active']) {
  if (!button.includes(state)) problems.push('button is missing ' + state + ': ' + button.join(', '));
}
if (accordion.join(',') !== [...accordion].sort().join(',')) problems.push('states are not sorted');

if (problems.length) { console.error('FAIL ' + problems.join('; ')); process.exit(1); }
console.log('component-states check passed: 5 assertions, accordion reports ' + accordion.length + ' states');
`,
);

execFileSync(process.execPath, ['--experimental-strip-types', entry], { stdio: 'inherit' });
