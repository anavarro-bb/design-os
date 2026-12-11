// Self-check for the inspector's safelist: every class the Style panel's closed
// option lists can write must be covered by src/styles/inspector-utilities.css,
// and every free-text axis must have its prefix covered. Tailwind only compiles
// the class strings it can see, so a panel option that is missing here lands in
// the DOM and changes nothing.
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/inspector-utilities.css', import.meta.url), 'utf8');
const panel = readFileSync(
  new URL('../src/components/shell/panels/layer-style.tsx', import.meta.url),
  'utf8',
);

/** Tailwind's own `@source inline()` brace expansion: {a,b}, {1..9} and {1..9..2}. */
function expand(pattern) {
  const open = pattern.indexOf('{');
  if (open === -1) return [pattern];
  let depth = 0;
  let close = -1;
  for (let i = open; i < pattern.length; i += 1) {
    if (pattern[i] === '{') depth += 1;
    else if (pattern[i] === '}' && --depth === 0) { close = i; break; }
  }
  if (close === -1) return [pattern];
  const head = pattern.slice(0, open);
  const tail = pattern.slice(close + 1);
  const body = pattern.slice(open + 1, close);
  const parts = [];
  let level = 0;
  let start = 0;
  for (let i = 0; i <= body.length; i += 1) {
    const ch = body[i];
    if (ch === '{') level += 1;
    else if (ch === '}') level -= 1;
    if (i === body.length || (ch === ',' && level === 0)) { parts.push(body.slice(start, i)); start = i + 1; }
  }
  const choices = parts.flatMap((part) => {
    const range = /^(-?\d+)\.\.(-?\d+)(?:\.\.(\d+))?$/.exec(part);
    if (!range) return expand(part);
    const [, from, to, step] = range;
    const by = Number(step ?? 1);
    const out = [];
    for (let n = Number(from); n <= Number(to); n += by) out.push(String(n));
    return out;
  });
  return choices.flatMap((choice) => expand(`${head}${choice}${tail}`));
}

const safelisted = new Set(
  [...css.matchAll(/@source\s+inline\("([^"]+)"\)/g)].flatMap((m) => expand(m[1])),
);

/** A class the panel writes, not a label or a JSX value. */
const isUtility = (text) => /^-?[a-z][a-z0-9]*(-[a-z0-9.[\]/%]+)*$/.test(text);

const wanted = new Map(); // class -> where it came from

const want = (text, source) => {
  if (isUtility(text) && !wanted.has(text)) wanted.set(text, source);
};

// Literal option values: `value: "text-left"`, and the class arrays behind the
// Flow select, exactPattern() clears and the `keep` lists.
for (const m of panel.matchAll(/\bvalue:\s*"([^"]+)"/g)) want(m[1], 'option value');
for (const m of panel.matchAll(/\b(?:classes|options):\s*\[([^\]]*)\]/g)) {
  for (const s of m[1].matchAll(/"([^"]+)"/g)) want(s[1], 'class array');
}
for (const m of panel.matchAll(/exactPattern\(\[([^\]]*)\]\)/g)) {
  for (const s of m[1].matchAll(/"([^"]+)"/g)) want(s[1], 'exactPattern');
}
// Families built at runtime from a token list and a prefix, e.g.
// ["thin",...].map((w) => ({ value: `font-${w}` })) and Object.keys(TEXT_SIZE_PX).
for (const m of panel.matchAll(/\bvalue:\s*`([a-z-]+)-\$\{/g)) {
  const before = panel.slice(0, m.index);
  const list = [...before.matchAll(/\[\s*((?:"[^"]+",?\s*)+)\]/g)].pop();
  const record = [...before.matchAll(/=\s*\{\s*((?:(?:"[^"]+"|[a-z][a-z0-9]*)\s*:\s*\d+,?\s*)+)\}/g)].pop();
  // Whichever token list sits closest above the template is the family's own.
  const source = (record?.index ?? -1) > (list?.index ?? -1)
    ? [...record[1].matchAll(/(?:"([^"]+)"|\b([a-z0-9][a-z0-9]*))\s*:/g)].map((k) => k[1] ?? k[2])
    : list
      ? [...list[1].matchAll(/"([^"]+)"/g)].map((s) => s[1])
      : [];
  for (const token of source) want(`${m[1]}-${token}`, `\`${m[1]}-\${…}\``);
}

// Free-text axes: a prefix with no coverage at all is the same bug, so each one
// has to resolve at least its zero/one step or a colour.
const prefixes = new Set([...panel.matchAll(/\bprefix:\s*"([^"]+)"/g)].map((m) => m[1]));
for (const m of panel.matchAll(/\bkeep:\s*\[([^\]]*)\]/g)) {
  // A keep list holds both classes (border-dashed) and bare prefixes
  // (ring-offset), so each entry has to satisfy one check or the other.
  for (const s of m[1].matchAll(/"([^"]+)"/g)) {
    if (safelisted.has(s[1])) continue;
    prefixes.add(s[1]);
  }
}
for (const m of panel.matchAll(/\b(?:all|prefix):\s*"([^"]+)"|\bshortLabel:[^}]*?prefix:\s*"([^"]+)"/g)) {
  prefixes.add(m[1] ?? m[2]);
}
for (const m of panel.matchAll(/\b(?:axes|sides):\s*\[([^\]]*)\]/g)) {
  for (const s of m[1].matchAll(/"([^"]+)"/g)) prefixes.add(s[1]);
}

const problems = [];
for (const [cls, source] of wanted) {
  if (!safelisted.has(cls)) problems.push(`${cls} (${source}) is not safelisted`);
}
const uncovered = [...prefixes].filter(
  (prefix) => !['0', '1', 'primary', 'xl', 'none', 'full'].some((v) => safelisted.has(`${prefix}-${v}`)),
);
for (const prefix of uncovered) problems.push(`prefix ${prefix}-* has no safelisted value`);

// Count floors: if the readers above stop finding the panel's data, the check
// must fail rather than pass on an empty set.
if (wanted.size < 60) problems.push(`only ${wanted.size} option classes read from the panel`);
if (prefixes.size < 30) problems.push(`only ${prefixes.size} axis prefixes read from the panel`);
if (safelisted.size < 5000) problems.push(`only ${safelisted.size} classes safelisted`);

// The frame's entry stopped importing globals.css when its safelist chunk was
// cut from 80.9 kB to 47.5 kB, which means it no longer sees
// `@custom-variant dark (&:where(.shell-dark, .shell-dark *))`. A `dark:`
// pattern added here would therefore compile against Tailwind's default
// prefers-color-scheme query instead of the app's class, and it would do it
// silently — the CSS builds, the rule just never matches. Either move the
// custom variant into system-theme.css, which the entry does import, or do not
// safelist a dark: pattern.
const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');
const entry = stripComments(readFileSync('src/styles/inspector-utilities.css', 'utf8'));
const reachable = entry + stripComments(readFileSync('src/styles/system-theme.css', 'utf8'));
// The declaration, not a mention of it: this file's own comment names the
// at-rule, and matching that is how the first version of this guard passed a
// negative test it should have failed.
if (/dark:/.test(entry) && !/@custom-variant\s+dark\s*\(/.test(reachable)) {
  problems.push(
    'a dark: pattern is safelisted but the frame entry cannot see @custom-variant dark, ' +
      'so it would compile against prefers-color-scheme instead of .shell-dark',
  );
}

if (problems.length) {
  console.error(`FAIL ${problems.join('; ')}`);
  process.exit(1);
}
console.log(
  `inspector-utilities check passed: ${safelisted.size} classes safelisted, covering the panel's ${wanted.size} option values and all ${prefixes.size} free-text axis prefixes`,
);
