// Self-check for the Lint page's real checker: known-bad classes in the
// installed components must surface as offenders, known-clean rules must
// pass, and a rule with no data source (inline styles) must report unknown
// rather than a fabricated pass.
import { execFileSync } from 'node:child_process';
import { writeFileSync, readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'lint-run-'));
const libPath = new URL('../src/lib/lint-run.ts', import.meta.url).pathname;
const classesPath = new URL('../src/lib/component-classes.ts', import.meta.url).pathname;
const contrastPath = new URL('../src/lib/contrast.ts', import.meta.url).pathname;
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

const lib = join(dir, 'lint-run.ts');
writeFileSync(
  lib,
  readFileSync(libPath, 'utf8')
    .replace('"./component-classes"', JSON.stringify(classesPath))
    .replace('"./contrast"', JSON.stringify(contrastPath))
    .replace('"./system-defaults"', JSON.stringify(defaultsPath)),
);

const entry = join(dir, 'check.ts');
writeFileSync(
  entry,
  `import { runLintChecks } from ${JSON.stringify(lib)};
import { DEFAULT_SYSTEM } from ${JSON.stringify(defaultsPath)};

const problems: string[] = [];
const results = runLintChecks(DEFAULT_SYSTEM);

const ids = [
  "colors/raw", "sizes/made-up", "classes/dynamic", "classes/written-out",
  "styles/inline", "colors/red-text", "contrast/body", "contrast/primary",
  "theme/dark-parity", "radius/consistency", "spacing/scale",
];
for (const id of ids) {
  if (!results[id]) problems.push(id + ' is missing from the results');
}

// Real offenders this system's own components carry today: button's small
// sizes clamp their radius with an arbitrary value instead of the scale, and
// input-group pulls its icon buttons in with arbitrary negative margins.
const madeUp = results['sizes/made-up'];
if (madeUp.passes !== false) problems.push('sizes/made-up should fail: ' + JSON.stringify(madeUp));
const buttonOffender = madeUp.offenders.find((o) => o.component === 'button');
if (!buttonOffender || !buttonOffender.classes.some((c) => c.includes('rounded-['))) {
  problems.push("sizes/made-up should catch button's arbitrary rounded-[...] classes");
}

const spacing = results['spacing/scale'];
if (spacing.passes !== false) problems.push('spacing/scale should fail: ' + JSON.stringify(spacing));
const inputGroupOffender = spacing.offenders.find((o) => o.component === 'input-group');
if (!inputGroupOffender || !inputGroupOffender.classes.some((c) => c.includes('ml-['))) {
  problems.push('spacing/scale should catch input-group\\'s arbitrary ml-[...] classes');
}

// Rules with nothing to flag in the shipped components today.
for (const id of ['colors/raw', 'colors/red-text', 'classes/dynamic', 'classes/written-out']) {
  if (results[id].passes !== true) problems.push(id + ' should currently pass: ' + JSON.stringify(results[id]));
  if (results[id].offenders.length !== 0) problems.push(id + ' should have no offenders');
}

// A rule with no data source reports unknown, not a fabricated pass.
const inline = results['styles/inline'];
if (inline.passes !== null) problems.push('styles/inline should be unknown (null), got ' + inline.passes);
if (!inline.note) problems.push('styles/inline should explain why it is unknown');

// Contrast is computed, not asserted: the default neutral system reads AAA
// in both themes for its body and primary pairs.
for (const id of ['contrast/body', 'contrast/primary']) {
  const result = results[id];
  if (result.passes !== true) problems.push(id + ' should pass for the default system: ' + JSON.stringify(result));
  if (!result.note || !result.note.includes('light') || !result.note.includes('dark')) {
    problems.push(id + ' note should report both themes: ' + result.note);
  }
}

// Dark parity: a light-only override is a real mismatch.
const withOverride = { ...DEFAULT_SYSTEM, light: { ...DEFAULT_SYSTEM.light, accent: 'oklch(0.5 0.2 200)' } };
const parity = runLintChecks(withOverride)['theme/dark-parity'];
if (parity.passes !== false) problems.push('theme/dark-parity should fail once light has an override dark lacks');
if (!parity.offenders.some((o) => o.component === '--accent')) {
  problems.push('theme/dark-parity should name the mismatched token');
}
const noOverrides = runLintChecks(DEFAULT_SYSTEM)['theme/dark-parity'];
if (noOverrides.passes !== true) problems.push('theme/dark-parity should pass with no overrides at all');

// Radius consistency: button's own base reaches for rounded-lg, not
// rounded-md, and input/select carry no cva data to check at all.
const radius = results['radius/consistency'];
if (radius.passes !== false) problems.push('radius/consistency should fail: ' + JSON.stringify(radius));
const buttonRadius = radius.offenders.find((o) => o.component === 'button');
if (!buttonRadius || !buttonRadius.classes.includes('rounded-lg')) {
  problems.push("radius/consistency should flag button's rounded-lg");
}
if (!radius.note || !radius.note.includes('input') || !radius.note.includes('select')) {
  problems.push('radius/consistency should say input and select have no data to check');
}

// A hex literal or a raw palette class dropped into either data source must
// be caught, whether it is a component class or a token override.
const hexOverride = { ...DEFAULT_SYSTEM, light: { ...DEFAULT_SYSTEM.light, primary: '#3b82f6' } };
const hexColors = runLintChecks(hexOverride)['colors/raw'];
if (hexColors.passes !== false) problems.push('colors/raw should fail on a hex token override');
if (!hexColors.offenders.some((o) => o.component.includes('primary'))) {
  problems.push('colors/raw should name the offending token');
}

if (problems.length) {
  console.error('FAIL ' + problems.join('; '));
  process.exit(1);
}
console.log(
  'lint-run check passed: 11 rules checked, ' +
    madeUp.offenders.length + ' components flagged for made-up sizes, ' +
    spacing.offenders.length + ' for arbitrary spacing, ' +
    'styles/inline reports unknown, radius/consistency catches button\\'s rounded-lg.',
);
`,
);

execFileSync(process.execPath, ['--experimental-strip-types', entry], { stdio: 'inherit' });
