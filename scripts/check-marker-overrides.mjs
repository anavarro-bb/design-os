// Self-check for the Utilities tab's marker overrides, which the preview now
// honours: a marker must resolve to the classes its own cva declares, the swap
// must replace exactly those and keep everything else, and a slot marker must
// name the data-slot it marks (cn-accordion-trigger marks "accordion-trigger",
// whose marker.value is only "trigger").
import { execFileSync } from 'node:child_process';
import { writeFileSync, readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'marker-overrides-'));
const entry = join(dir, 'check.ts');
const manifest = new URL('../src/lib/component-rules-manifest.ts', import.meta.url).pathname;
const classes = new URL('../src/lib/component-classes.ts', import.meta.url).pathname;

// Node's type-stripping loader resolves relative imports literally, so they are
// rewritten to absolute paths with their extension (as check-component-states
// does).
const libPath = join(dir, 'marker-classes.ts');
writeFileSync(
  libPath,
  readFileSync(new URL('../src/lib/marker-classes.ts', import.meta.url).pathname, 'utf8')
    .replace('"./component-rules-manifest"', JSON.stringify(manifest))
    .replace('"./component-classes"', JSON.stringify(classes)),
);

writeFileSync(
  entry,
  `import { markerDefaults, markerTarget, overrideClasses, slotOf } from ${JSON.stringify(libPath)};

const problems: string[] = [];
const is = (label: string, got: unknown, want: unknown) => {
  const a = JSON.stringify(got);
  const b = JSON.stringify(want);
  if (a !== b) problems.push(label + ': ' + a + ' is not ' + b);
};

// A variant marker belongs to its component, and resolves to the cva's
// classes - the manifest carries none for a variant, which is why a lookup
// that stopped at the manifest could never find the variant in the DOM.
const secondary = markerTarget('cn-button-variant-secondary');
if (!secondary) problems.push('cn-button-variant-secondary is not in the manifest');
else {
  is('owning component', secondary.slug, 'button');
  is('marker kind', secondary.marker.kind, 'variant');
  is('the slots it may touch', secondary.slots, ['button']);
  is('the manifest has no variant classes', secondary.marker.classes, []);
  const defaults = markerDefaults(secondary.slug, secondary.marker);
  is('resolved from the cva', defaults, [
    'bg-secondary',
    'text-secondary-foreground',
    'hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]',
    'aria-expanded:bg-secondary',
    'aria-expanded:text-secondary-foreground',
  ]);

  // The swap: the marker owns its own classes, so those go; the base and the
  // size classes the element also carries are not the marker's to touch.
  const rendered = ['inline-flex', 'h-8', ...defaults, 'px-2.5'];
  is(
    'override replaces only its own classes',
    overrideClasses(rendered, defaults, ['bg-emerald-500', 'text-white']),
    ['inline-flex', 'h-8', 'px-2.5', 'bg-emerald-500', 'text-white'],
  );
  is(
    'an override already present is not duplicated',
    overrideClasses(['inline-flex', 'bg-secondary'], ['bg-secondary'], ['inline-flex']),
    ['inline-flex'],
  );
  is('an empty override just clears the marker', overrideClasses(rendered, defaults, []), [
    'inline-flex',
    'h-8',
    'px-2.5',
  ]);
}

// The root slot marker is the cva base - 29 utilities on Button, the number
// the reference's own panel shows.
const root = markerTarget('cn-button');
if (!root) problems.push('cn-button is not in the manifest');
else {
  is('slot marker names its data-slot', slotOf(root.marker), 'button');
  is('root slot is the cva base', markerDefaults(root.slug, root.marker).length, 29);
}

// A sub-slot's marker name, not its value, is the data-slot in the DOM.
const trigger = markerTarget('cn-accordion-trigger');
if (!trigger) problems.push('cn-accordion-trigger is not in the manifest');
else {
  is('sub-slot value is short', trigger.marker.value, 'trigger');
  is('sub-slot data-slot', slotOf(trigger.marker), 'accordion-trigger');
}

is('an unknown marker has no target', markerTarget('cn-not-a-component'), undefined);

if (problems.length) {
  console.error('FAIL ' + problems.join('; '));
  process.exit(1);
}
console.log(
  'marker-overrides check passed: cn-button resolves to its 29 cva base classes, ' +
    "cn-button-variant-secondary to the cva's 5, and an override replaces exactly those",
);
`,
);

execFileSync(process.execPath, ['--experimental-strip-types', entry], { stdio: 'inherit' });
