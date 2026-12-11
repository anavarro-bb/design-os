// Self-check for the brand rules: only a logo or a mark carries a dark file and
// a height, and a registry name must be scoped.
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'brand-assets-'));
const entry = join(dir, 'check.ts');
writeFileSync(
  entry,
  `import { validateAsset, validateRegistryName } from ${JSON.stringify(
    new URL('../src/lib/brand-assets.ts', import.meta.url).pathname,
  )};

const problems: string[] = [];
const is = (label: string, got: unknown, want: unknown) => {
  if (JSON.stringify(got) !== JSON.stringify(want))
    problems.push(label + ': ' + JSON.stringify(got) + ' is not ' + JSON.stringify(want));
};

is('logo dark ok', validateAsset({ kind: 'logo', file: 'logo.svg', darkFile: 'logo-dark.svg', height: 32 }, 'darkFile'), null);
is('favicon dark', validateAsset({ kind: 'favicon', file: 'favicon.ico', darkFile: 'favicon-dark.ico', height: null }, 'darkFile'), 'Only a logo or a mark has a dark file.');
is('favicon height', validateAsset({ kind: 'favicon', file: 'favicon.ico', darkFile: '', height: 32 }, 'height'), 'Only a logo or a mark has a height and a dark fallback.');
is('height with no file', validateAsset({ kind: 'mark', file: '', darkFile: '', height: 32 }, 'height'), 'There is no logo or mark file to set a height for.');
is('mark height ok', validateAsset({ kind: 'mark', file: 'logo-mark.svg', darkFile: '', height: 48 }, 'height'), null);
is('registry ok', validateRegistryName('@acme/ui'), null);
is('registry empty', validateRegistryName(' '), 'Name cannot be empty.');
is('registry unscoped', validateRegistryName('acme'), 'Registry names must start with @ (e.g., @v0, @acme)');

if (problems.length) { console.error('FAIL ' + problems.join('; ')); process.exit(1); }
console.log('brand-assets check passed: 8 assertions over dark files, heights and registry names');
`,
);

execFileSync(process.execPath, ['--experimental-strip-types', entry], { stdio: 'inherit' });
