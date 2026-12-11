// Guard: every demo for a component that declares variant/size/orientation/align
// axes (src/lib/component-classes.ts) must mention every value of every axis,
// so a future edit can't silently drop a variant from its Demo.
//
// HONESTY NOTE: this reads each demo file's SOURCE TEXT — it does not render
// the component or execute React. It can only prove a value's string is
// present or absent somewhere in the file (case-insensitive, whole word). It
// cannot prove the value is actually passed to the right prop, that the JSX
// is valid, or that the rendered output looks right. A demo that writes the
// word "sm" in an unrelated comment would false-pass; a demo that renders a
// value only via a variable nobody reads would false-fail. Treat a pass here
// as "no variant was textually dropped," not as "the demo is correct."
import { execFileSync } from 'node:child_process';
import { writeFileSync, readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'demo-coverage-'));
const classesPath = new URL('../src/lib/component-classes.ts', import.meta.url).pathname;
const demosDir = new URL('../src/components/preview/demos/', import.meta.url).pathname;

// Mirrors the temp-dir import-rewrite pattern in check-component-states.mjs:
// Node's type-stripping loader resolves relative imports literally, so a
// copy with any relative imports rewritten to absolute paths is what gets
// executed. component-classes.ts has no imports of its own today, but the
// rewrite is kept so this script keeps working if that ever changes.
const classes = join(dir, 'component-classes.ts');
writeFileSync(
  classes,
  readFileSync(classesPath, 'utf8').replace('"./component-rules-manifest"', JSON.stringify(
    new URL('../src/lib/component-rules-manifest.ts', import.meta.url).pathname,
  )),
);

const entry = join(dir, 'check.ts');
writeFileSync(
  entry,
  `import { COMPONENT_CLASSES } from ${JSON.stringify(classes)};
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const demosDir = ${JSON.stringify(demosDir)};
const problems: string[] = [];
let axesChecked = 0;

for (const [slug, entry] of Object.entries(COMPONENT_CLASSES)) {
  const axes = Object.entries(entry.groups);
  if (axes.length === 0) continue; // no declared axis: nothing for this guard to check

  const demoPath = join(demosDir, slug + '.tsx');
  if (!existsSync(demoPath)) {
    problems.push(slug + ': has declared axes but no demos/' + slug + '.tsx');
    continue;
  }
  // Every demo's own boilerplate ("export default function FooDemo") would
  // otherwise false-pass the "default" axis value in every single component,
  // regardless of whether it actually demos the default variant/size.
  const source = readFileSync(demoPath, 'utf8').replace(/export default function/g, '');

  for (const [axis, values] of axes) {
    for (const value of Object.keys(values)) {
      axesChecked++;
      // Whole-word, case-insensitive: matches a literal prop value ("sm",
      // "outline") or a label that documents an implicit default ("Default").
      const re = new RegExp('\\\\b' + value.replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&') + '\\\\b', 'i');
      if (!re.test(source)) {
        problems.push(slug + ': demo never mentions ' + axis + '="' + value + '"');
      }
    }
  }
}

if (problems.length) {
  console.error('FAIL\\n' + problems.join('\\n'));
  process.exit(1);
}
console.log('demo-coverage check passed: ' + axesChecked + ' axis values across ' +
  Object.values(COMPONENT_CLASSES).filter((e) => Object.keys(e.groups).length).length +
  ' components all mentioned in their demo source');
`,
);

execFileSync(process.execPath, ['--experimental-strip-types', entry], { stdio: 'inherit' });
