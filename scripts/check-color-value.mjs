// Self-check for the colour reader: known values must produce the reference's
// own messages, and a gradient must round-trip to the CSS it commits.
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'color-value-'));
const entry = join(dir, 'check.ts');
writeFileSync(
  entry,
  `import { flipStops, gradientCss, validateColour, validateGradient, validateOpacity, validateTokenName } from ${JSON.stringify(
    new URL('../src/lib/color-value.ts', import.meta.url).pathname,
  )};

const problems: string[] = [];
const is = (label: string, got: unknown, want: unknown) => {
  if (JSON.stringify(got) !== JSON.stringify(want))
    problems.push(label + ': ' + JSON.stringify(got) + ' is not ' + JSON.stringify(want));
};

is('valid oklch', validateColour('oklch(0.205 0 0)'), null);
is('valid with alpha', validateColour('oklch(0.205 0 0 / 0.5)'), null);
is('empty', validateColour('  '), 'Colour is empty.');
is('hex', validateColour('#3b82f6'), 'Expected a canonical oklch(...) string');
is('tailwind name', validateColour('red-500'), 'Expected a canonical oklch(...) string');
is('out of gamut', validateColour('oklch(0.7 0.44 29)'), 'Outside sRGB: oklch(0.7 0.44 29)');
is('opacity ok', validateOpacity('0.5'), null);
is('opacity high', validateOpacity('1.4'), 'Opacity must be between 0 and 1.');

const linear = { type: 'linear' as const, angle: 90, stops: ['oklch(1 0 0)', 'oklch(0.7 0 0)', 'oklch(0.2 0 0)'] as [string, string, string] };
is('gradient ok', validateGradient(linear), null);
is('gradient css', gradientCss(linear), 'linear-gradient(90deg, oklch(1 0 0), oklch(0.7 0 0), oklch(0.2 0 0))');
is('conic css', gradientCss({ ...linear, type: 'conic' }), 'conic-gradient(from 90deg, oklch(1 0 0), oklch(0.7 0 0), oklch(0.2 0 0))');
is('flip', flipStops(linear).stops, ['oklch(0.2 0 0)', 'oklch(0.7 0 0)', 'oklch(1 0 0)']);
is('angle', validateGradient({ ...linear, angle: 400 }), 'The angle must be between 0 and 360 degrees.');
is('two stops', validateGradient({ ...linear, stops: ['oklch(1 0 0)', '', 'oklch(0.2 0 0)'] }), "Tailwind's from, via and to take three stops");

is('token ok', validateTokenName('brand-ink'), null);
is('token empty', validateTokenName(''), 'Token name is required.');
is('token caps', validateTokenName('Brand'), 'Use lowercase letters, numbers and dashes, up to 40, starting and ending with a letter or number.');

if (problems.length) { console.error('FAIL ' + problems.join('; ')); process.exit(1); }
console.log('color-value check passed: 17 assertions over oklch, opacity, gradients and token names');
`,
);

execFileSync(process.execPath, ['--experimental-strip-types', entry], { stdio: 'inherit' });
