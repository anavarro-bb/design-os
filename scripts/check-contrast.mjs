// Self-check for the contrast reader: known pairs must produce the ratios WCAG
// gives them, and the rating must follow the 2.2 thresholds.
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'contrast-'));
const entry = join(dir, 'check.ts');
writeFileSync(
  entry,
  `import { contrastLabel, contrastRatio, rate } from ${JSON.stringify(new URL('../src/lib/contrast.ts', import.meta.url).pathname)};

const problems: string[] = [];
const near = (label: string, got: number | null, want: number, slack = 0.35) => {
  if (got === null || Math.abs(got - want) > slack) problems.push(label + ': ' + got + ' is not within ' + slack + ' of ' + want);
};

// Black on white is 21:1 exactly.
near('black on white', contrastRatio('oklch(0 0 0)', 'oklch(1 0 0)'), 21);
// The default system's body pair, as the reference reports it on /color.
near('foreground on background', contrastRatio('oklch(0.145 0 0)', 'oklch(1 0 0)'), 19.79);
// muted-foreground on muted, which is the pair the reference reads as 4.34.
near('muted-foreground on muted', contrastRatio('oklch(0.556 0 0)', 'oklch(0.97 0 0)'), 4.34);
// Same colour twice is 1:1.
near('identical', contrastRatio('oklch(0.5 0 0)', 'oklch(0.5 0 0)'), 1, 0.01);

if (rate(21) !== 'AAA') problems.push('21 should be AAA');
if (rate(4.6) !== 'AA') problems.push('4.6 should be AA');
if (rate(3.2) !== 'AA large') problems.push('3.2 should be AA large');
if (rate(2) !== 'Fail') problems.push('2 should be Fail');
if (contrastRatio('#fff', 'oklch(1 0 0)') !== null) problems.push('a hex value should not parse');
const label = contrastLabel('oklch(0.145 0 0)', 'oklch(1 0 0)');
if (!label || !/^\\d+\\.\\d{2} · AAA$/.test(label)) problems.push('label shape: ' + label);

if (problems.length) { console.error('FAIL ' + problems.join('; ')); process.exit(1); }
console.log('contrast check passed: 10 assertions, body pair reads ' + label);
`,
);

execFileSync(process.execPath, ['--experimental-strip-types', entry], { stdio: 'inherit' });
