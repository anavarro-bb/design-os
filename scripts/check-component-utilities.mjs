// Self-check for the Utilities tab's grouping: Button's own classes must
// split into the right state subsections with the right counts, and every
// state prefix must land in its matching group.
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'component-utilities-'));
const libPath = new URL('../src/lib/component-utilities.ts', import.meta.url).pathname;
const manifestPath = new URL('../src/lib/component-rules-manifest.ts', import.meta.url).pathname;
const classesLib = new URL('../src/lib/component-classes.ts', import.meta.url).pathname;

// component-utilities.ts only imports the manifest's *types*, which Node's
// type-stripping loader erases, so (unlike check-component-states.mjs) no
// relative-import rewrite is needed here - both libs can be imported by
// their real absolute paths directly from the generated entry file.
const entry = join(dir, 'check.ts');
writeFileSync(
  entry,
  `import { COMPONENT_CLASSES, utilityCount } from ${JSON.stringify(classesLib)};\nimport { classifyUtility, componentUtilitySections, groupUtilities, STATE_GROUP_ORDER, totalUtilityCount } from ${JSON.stringify(libPath)};
import { rulesFor } from ${JSON.stringify(manifestPath)};

const problems: string[] = [];

// The reference's own numbers for Button, which come from the component's cva:
// 29 utilities on the root (15 default, 3 focus, 1 pressed, 2 disabled,
// 5 invalid, 3 icons) and 99 across every axis.
const cva = COMPONENT_CLASSES.button;
if (!cva) problems.push("button has no cva entry");
else {
  const counts: Record<string, number> = {};
  for (const name of cva.base) {
    const kind = classifyUtility(name);
    counts[kind] = (counts[kind] ?? 0) + 1;
  }
  const want: Record<string, number> = { default: 15, focus: 3, pressed: 1, disabled: 2, invalid: 5, icons: 3 };
  for (const [kind, n] of Object.entries(want)) {
    if (counts[kind] !== n) problems.push("button " + kind + ": " + (counts[kind] ?? 0) + " is not " + n);
  }
  if (cva.base.length !== 29) problems.push("button root: " + cva.base.length + " is not 29");
  if (utilityCount("button") !== 99) problems.push("button total: " + utilityCount("button") + " is not 99");
  if ((cva.groups.variant?.default ?? []).length !== 3)
    problems.push("button's default variant should carry three utilities");
}
const is = (label: string, got: unknown, want: unknown) => {
  const a = JSON.stringify(got);
  const b = JSON.stringify(want);
  if (a !== b) problems.push(label + ': ' + a + ' is not ' + b);
};

const button = rulesFor('button');
if (!button) problems.push('button is missing from the manifest');
const slot = button?.markers.find((marker) => marker.kind === 'slot');
if (!slot) problems.push('button has no slot marker');

if (slot) {
  const groups = groupUtilities(slot.classes);
  const byKind = new Map(groups.map((group) => [group.kind, group.classes.length]));

  // Button's real manifest data today: 13 base classes, none of them
  // focus-visible/active/aria-invalid - a gap from the reference's 29
  // (15/3/1/2/5/3), logged in the report rather than hidden here.
  is('button default count', byKind.get('default') ?? 0, 9);
  is('button disabled count', byKind.get('disabled') ?? 0, 2);
  is('button icons count', byKind.get('icons') ?? 0, 2);
  is('button focus count', byKind.get('focus') ?? 0, 0);
  is('button pressed count', byKind.get('pressed') ?? 0, 0);
  is('button invalid count', byKind.get('invalid') ?? 0, 0);
  is('button group order', groups.map((g) => g.kind), ['default', 'disabled', 'icons']);
  is(
    'button total',
    groups.reduce((sum, g) => sum + g.classes.length, 0),
    slot.classes.length,
  );
  is('first default class kept in order', groups[0]?.classes[0], slot.classes[0]);

  const sections = componentUtilitySections(button, 'Button', (marker) => marker.classes);
  is('all marker sections built', sections.length, button.markers.length);
  is('All (N) sums every section', totalUtilityCount(sections), slot.classes.length);
}

// A state prefix must land in its matching group, dark-mode or not.
is('focus-visible', classifyUtility('focus-visible:border-ring'), 'focus');
is('active (pressed)', classifyUtility("active:not-aria-[haspopup]:translate-y-px"), 'pressed');
is('disabled', classifyUtility('disabled:opacity-50'), 'disabled');
is('aria-invalid', classifyUtility('aria-invalid:border-destructive'), 'invalid');
is('dark + aria-invalid stays invalid', classifyUtility('dark:aria-invalid:ring-destructive/40'), 'invalid');
is('svg scope', classifyUtility('[&_svg]:shrink-0'), 'icons');
is("svg :not() scope", classifyUtility("[&_svg:not([class*='size-'])]:size-4"), 'icons');
is('no prefix is default', classifyUtility('rounded-lg'), 'default');
is('group order is fixed', STATE_GROUP_ORDER, ['default', 'focus', 'pressed', 'disabled', 'invalid', 'icons']);

if (problems.length) {
  console.error('FAIL ' + problems.join('; '));
  process.exit(1);
}
console.log(
  'component-utilities check passed: button groups to default 9 / disabled 2 / icons 2 (13 total), ' +
    'plus the numbers the reference shows, read from the cva: 29 on the root (15/3/1/2/5/3) and 99 in total',
);
`,
);

execFileSync(process.execPath, ['--experimental-strip-types', entry], { stdio: 'inherit' });
