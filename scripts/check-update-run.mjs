// Self-check for the Updates page's real comparison: the untouched default
// system must report no differences, and a system with a known marker,
// token, or foundation override must report exactly that override.
import { execFileSync } from 'node:child_process';
import { writeFileSync, readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'update-run-'));
const libPath = new URL('../src/lib/update-run.ts', import.meta.url).pathname;
const manifestPath = new URL('../src/lib/component-rules-manifest.ts', import.meta.url).pathname;
const defaultsSourcePath = new URL('../src/lib/system-defaults.ts', import.meta.url).pathname;
const fontsPath = new URL('../src/lib/fonts-manifest.ts', import.meta.url).pathname;
const themesPath = new URL('../src/lib/themes-manifest.ts', import.meta.url).pathname;

// Node's type-stripping loader resolves relative imports literally, so every
// copied lib's relative imports are rewritten to their absolute paths -
// system-defaults.ts has two of its own, so it is copied and rewritten too.
const defaultsPath = join(dir, 'system-defaults.ts');
writeFileSync(
  defaultsPath,
  readFileSync(defaultsSourcePath, 'utf8')
    .replace('"./fonts-manifest"', JSON.stringify(fontsPath))
    .replace('"./themes-manifest"', JSON.stringify(themesPath)),
);

const lib = join(dir, 'update-run.ts');
writeFileSync(
  lib,
  readFileSync(libPath, 'utf8')
    .replace('"./component-rules-manifest"', JSON.stringify(manifestPath))
    .replace('"./system-defaults"', JSON.stringify(defaultsPath)),
);

const entry = join(dir, 'check.ts');
writeFileSync(
  entry,
  `import { runUpdateCheck } from ${JSON.stringify(lib)};
import { DEFAULT_SYSTEM } from ${JSON.stringify(defaultsPath)};
import { COMPONENT_RULES } from ${JSON.stringify(manifestPath)};

const problems: string[] = [];

// An untouched system carries no overrides at all, so the report must be
// empty in every dimension.
const clean = runUpdateCheck(DEFAULT_SYSTEM);
if (!clean.upToDate) problems.push('a system with no overrides should be upToDate: ' + JSON.stringify(clean));
if (clean.components.length !== 0) problems.push('a clean system should have no component diffs');
if (clean.tokens.length !== 0) problems.push('a clean system should have no token diffs');
if (clean.foundations.length !== 0) problems.push('a clean system should have no foundation diffs');

// A known marker override reports exactly its added/removed/kept classes
// against what that marker actually ships.
const alert = COMPONENT_RULES.find((c) => c.name === 'alert');
const alertBase = alert?.markers.find((m) => m.marker === 'cn-alert');
if (!alertBase) throw new Error('fixture assumption broken: cn-alert marker not found');
const shipped = alertBase.classes; // ["group/alert", "relative", "w-full"]
const withMarkerOverride = {
  ...DEFAULT_SYSTEM,
  markers: { 'cn-alert': [...shipped.slice(1), 'text-red-500'] }, // drops shipped[0], adds a new class
};
const markerReport = runUpdateCheck(withMarkerOverride);
if (markerReport.upToDate) problems.push('a system with a marker override should not be upToDate');
if (markerReport.markerCount !== 1) problems.push('exactly one marker should be reported overridden: ' + markerReport.markerCount);
const alertDiff = markerReport.components.find((c) => c.name === 'alert')?.markers.find((m) => m.marker === 'cn-alert');
if (!alertDiff) problems.push('the alert component diff should carry the cn-alert marker');
else {
  if (JSON.stringify(alertDiff.added) !== JSON.stringify(['text-red-500'])) problems.push('added should be exactly text-red-500: ' + JSON.stringify(alertDiff.added));
  if (JSON.stringify(alertDiff.removed) !== JSON.stringify([shipped[0]])) problems.push('removed should be exactly ' + shipped[0] + ': ' + JSON.stringify(alertDiff.removed));
  const expectedKept = shipped.slice(1).sort();
  if (JSON.stringify(alertDiff.kept) !== JSON.stringify(expectedKept)) problems.push('kept should be exactly ' + JSON.stringify(expectedKept) + ': ' + JSON.stringify(alertDiff.kept));
}

// A known token override, in only one theme, reports exactly that token.
const withTokenOverride = { ...DEFAULT_SYSTEM, light: { ...DEFAULT_SYSTEM.light, primary: 'oklch(0.5 0.2 200)' } };
const tokenReport = runUpdateCheck(withTokenOverride);
if (tokenReport.upToDate) problems.push('a system with a token override should not be upToDate');
if (tokenReport.tokenCount !== 1) problems.push('exactly one token should be reported overridden: ' + tokenReport.tokenCount);
const tokenDiff = tokenReport.tokens[0];
if (!tokenDiff || tokenDiff.theme !== 'light' || tokenDiff.token !== 'primary' || tokenDiff.value !== 'oklch(0.5 0.2 200)') {
  problems.push('the token diff should name light/primary with its new value: ' + JSON.stringify(tokenDiff));
}

// A known foundation override reports old value to new.
const withFoundationOverride = { ...DEFAULT_SYSTEM, radius: 0 };
const foundationReport = runUpdateCheck(withFoundationOverride);
if (foundationReport.upToDate) problems.push('a system with a foundation override should not be upToDate');
if (foundationReport.foundationCount !== 1) problems.push('exactly one foundation value should be reported changed: ' + foundationReport.foundationCount);
const radiusDiff = foundationReport.foundations[0];
if (!radiusDiff || radiusDiff.key !== 'radius' || radiusDiff.oldValue !== String(DEFAULT_SYSTEM.radius) || radiusDiff.newValue !== '0') {
  problems.push('the foundation diff should report radius old -> new: ' + JSON.stringify(radiusDiff));
}

// A marker the manifest doesn't recognise is reported as fully added, not
// silently dropped.
const withUnknownMarker = { ...DEFAULT_SYSTEM, markers: { 'cn-not-a-real-marker': ['some-class'] } };
const unknownReport = runUpdateCheck(withUnknownMarker);
const unknownDiff = unknownReport.components[0]?.markers[0];
if (!unknownDiff || JSON.stringify(unknownDiff.added) !== JSON.stringify(['some-class']) || unknownDiff.removed.length !== 0) {
  problems.push('an unrecognised marker should report its classes as fully added: ' + JSON.stringify(unknownDiff));
}

if (problems.length) {
  console.error('FAIL ' + problems.join('; '));
  process.exit(1);
}
console.log(
  'update-run check passed: clean system reports upToDate, marker/token/foundation overrides each report exactly their diff, an unknown marker reports as fully added.',
);
`,
);

execFileSync(process.execPath, ['--experimental-strip-types', entry], { stdio: 'inherit' });
