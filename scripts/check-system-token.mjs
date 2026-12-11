// Self-check for the share-link encoding: a round trip returns the system
// unchanged, a malformed token is rejected rather than crashing, and the
// default system's own token decodes to something equal to DEFAULT_SYSTEM.
import { execFileSync } from 'node:child_process';
import { writeFileSync, readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'system-token-'));
const libPath = new URL('../src/lib/system-token.ts', import.meta.url).pathname;
const defaultsPath = new URL('../src/lib/system-defaults.ts', import.meta.url).pathname;
const fontsManifest = new URL('../src/lib/fonts-manifest.ts', import.meta.url).pathname;
const themesManifest = new URL('../src/lib/themes-manifest.ts', import.meta.url).pathname;

// Node's type-stripping loader resolves relative imports literally, so each
// hop of this chain is copied and rewritten to its absolute path with the
// extension: system-token -> system-defaults -> fonts/themes-manifest.
const defaults = join(dir, 'system-defaults.ts');
writeFileSync(
  defaults,
  readFileSync(defaultsPath, 'utf8')
    .replace('"./fonts-manifest"', JSON.stringify(fontsManifest))
    .replace('"./themes-manifest"', JSON.stringify(themesManifest)),
);

const lib = join(dir, 'system-token.ts');
writeFileSync(
  lib,
  readFileSync(libPath, 'utf8').replace('"./system-defaults"', JSON.stringify(defaults)),
);

const entry = join(dir, 'check.ts');
writeFileSync(
  entry,
  `import { DEFAULT_SYSTEM } from ${JSON.stringify(defaults)};
import { decode, encode } from ${JSON.stringify(lib)};

const problems: string[] = [];

// Round trip: a system with a known override survives encode -> decode.
const edited = { ...DEFAULT_SYSTEM, name: 'Acme', radius: 1.25, light: { '--radius': '9px' } };
const roundTripped = decode(encode(edited));
if (JSON.stringify(roundTripped) !== JSON.stringify(edited)) {
  problems.push('round trip did not return the same system: ' + JSON.stringify(roundTripped));
}

// A malformed token fails politely instead of throwing.
let rejected = false;
try {
  rejected = decode('not-a-real-token!!') === null;
} catch {
  problems.push('decode threw on a malformed token instead of returning null');
}
if (!rejected) problems.push('a malformed token was not rejected');
if (decode('') !== null) problems.push('an empty token was not rejected');

// The default system's own token decodes to something equal to DEFAULT_SYSTEM.
const defaultToken = encode(DEFAULT_SYSTEM);
const decodedDefault = decode(defaultToken);
if (JSON.stringify(decodedDefault) !== JSON.stringify(DEFAULT_SYSTEM)) {
  problems.push('the default system did not round-trip to DEFAULT_SYSTEM');
}

if (problems.length) { console.error('FAIL ' + problems.join('; ')); process.exit(1); }
console.log('system-token check passed: 4 assertions, default-system token is ' + defaultToken.length + ' chars');
`,
);

execFileSync(process.execPath, ['--experimental-strip-types', entry], { stdio: 'inherit' });
