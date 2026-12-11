// Self-check for the inspector's class algebra: an axis must rewrite only its
// own family, keep the classes that merely share its prefix, and put Tailwind's
// minus in front.
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'class-axes-'));
const entry = join(dir, 'check.ts');
writeFileSync(
  entry,
  `import { colourOf, colourPattern, exactPattern, isScaleValue, prefixPattern, prefixed, replace, valueOf, valueOfExcept } from ${JSON.stringify(
    new URL('../src/lib/class-axes.ts', import.meta.url).pathname,
  )};

const problems: string[] = [];
const is = (label: string, got: unknown, want: unknown) => {
  const a = JSON.stringify(got);
  const b = JSON.stringify(want);
  if (a !== b) problems.push(label + ': ' + a + ' is not ' + b);
};

// Border width must not take the border style with it.
const border = prefixPattern(['border'], ['border-solid', 'border-dashed', 'border-dotted', 'border-double', 'border-none']);
is('border width', replace(['border', 'border-dashed', 'p-4'], border, ['border-2']), ['border-dashed', 'p-4', 'border-2']);

// Text colour must not take the text alignment with it.
const text = prefixPattern(['text'], ['text-left', 'text-center', 'text-right', 'text-justify']);
is('text colour', replace(['text-center', 'text-muted-foreground'], text, ['text-primary']), ['text-center', 'text-primary']);

// Ring width must leave the ring offset alone.
const ring = prefixPattern(['ring'], ['ring-offset']);
is('ring width', replace(['ring-2', 'ring-offset-2'], ring, ['ring-4']), ['ring-offset-2', 'ring-4']);

// One value per side replaces the single value, and back again.
const space = prefixPattern(['p', 'px', 'py', 'pt', 'pr', 'pb', 'pl']);
is('sides', replace(['p-4', 'gap-2'], space, ['pt-2', 'pb-6']), ['gap-2', 'pt-2', 'pb-6']);
is('one value', replace(['pt-2', 'pb-6', 'gap-2'], space, ['p-4']), ['gap-2', 'p-4']);

// An exclusive axis only clears its own options.
const flow = exactPattern(['flex-row', 'flex-col']);
is('exclusive', replace(['flex', 'flex-row'], flow, ['flex-col']), ['flex', 'flex-col']);

// Reading values, including Tailwind's negative steps.
is('read', valueOf(['px-4', 'p-6'], 'p'), '6');
is('read side', valueOf(['pt-3'], 'pt'), '3');
is('read negative', valueOf(['-mt-2'], 'mt'), '-2');
is('read missing', valueOf(['p-4'], 'gap'), '');
// text-sm belongs to the size axis, so the colour axis must look past it.
is('colour past size', valueOfExcept(['text-sm', 'text-primary-foreground'], 'text', ['text-sm']), 'primary-foreground');
is('colour with only a size', valueOfExcept(['text-sm'], 'text', ['text-sm']), '');
// border-2 is the width axis's, border-destructive the colour axis's.
is('border colour', colourOf(['border-2', 'border-destructive', 'border-dashed'], 'border', ['border-dashed']), 'destructive');
is('border width is not a colour', colourOf(['border-2'], 'border'), '');
is('scale value', [isScaleValue('2'), isScaleValue('full'), isScaleValue('destructive')], [true, true, false]);
is('colour clear keeps the width', replace(['border-2', 'border-destructive'], colourPattern('border'), ['border-ring']), ['border-2', 'border-ring']);
is('write negative', prefixed('mt', '-2'), '-mt-2');
is('write auto', prefixed('mx', 'auto'), 'mx-auto');

if (problems.length) { console.error('FAIL ' + problems.join('; ')); process.exit(1); }
console.log('class-axes check passed: 19 assertions over prefix families, sides, negative steps, shared-prefix axes and colours');
`,
);

execFileSync(process.execPath, ['--experimental-strip-types', entry], { stdio: 'inherit' });
