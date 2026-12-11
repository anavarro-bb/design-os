// Durable guard for the 437 ProBlocks: every manifest block must resolve to a
// real component, no block file may be a stub, and previews must stay inside
// the lucide + shadcn-token contract (no @tabler/icons-react, no inline
// style attributes for styling). Node's type-stripping loader resolves
// relative imports literally, so the manifest/lib pair is copied to a temp
// dir with their mutual import rewritten to an absolute path, matching the
// pattern in check-component-states.mjs.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// A banner or confirm-bar block can be as small as 10 real lines (import +
// component + one icon + one line of copy). Below 8 there is no room left
// for both a distinct heading/content element and the component wrapper, so
// 8 catches an accidental near-empty stub without flagging the smallest
// legitimate blocks already in this codebase.
const MIN_LINES = 8;
const LOREM_RE = /lorem ipsum|dolor sit amet|\btodo\b|title here|content here|placeholder text/i;
const TABLER_RE = /@tabler\/icons-react/;
const INLINE_STYLE_RE = /\bstyle=\{\{/;

const root = new URL('..', import.meta.url).pathname;
const blockDir = join(root, 'src/components/preview/blocks');
const dir = mkdtempSync(join(tmpdir(), 'problocks-check-'));

const manifestSrc = join(root, 'src/lib/problocks-manifest.ts');
const libSrc = join(root, 'src/lib/problocks.ts');
const manifestDst = join(dir, 'problocks-manifest.ts');
const libDst = join(dir, 'problocks.ts');
writeFileSync(manifestDst, readFileSync(manifestSrc, 'utf8'));
writeFileSync(
  libDst,
  readFileSync(libSrc, 'utf8').replace('"./problocks-manifest"', JSON.stringify(manifestDst)),
);

const entry = join(dir, 'check.ts');
writeFileSync(
  entry,
  `import { PROBLOCK_ENTRIES } from ${JSON.stringify(manifestDst)};
import { componentKeysFor } from ${JSON.stringify(libDst)};
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const blockDir = ${JSON.stringify(blockDir)};
const files = new Set(readdirSync(blockDir).filter((f) => f.endsWith('.tsx')).map((f) => f.replace(/\\.tsx$/, '')));

const problems: string[] = [];

// 1. Coverage: every manifest block must resolve to a real component file.
const gaps: string[] = [];
for (const entry of PROBLOCK_ENTRIES) {
  const hit = componentKeysFor(entry.name).find((candidate) => files.has(candidate));
  if (!hit) gaps.push(entry.name);
}
if (gaps.length) problems.push(\`\${gaps.length} manifest block(s) resolve to no component: \${gaps.join(', ')}\`);

// 2 & 3. Substance and scope: scan every block file on disk.
const thin: string[] = [];
const lorem: string[] = [];
const tabler: string[] = [];
const inlineStyle: string[] = [];
for (const file of files) {
  const src = readFileSync(join(blockDir, \`\${file}.tsx\`), 'utf8');
  const lines = src.split('\\n').filter((l) => l.trim().length > 0).length;
  if (lines < ${MIN_LINES}) thin.push(\`\${file} (\${lines} lines)\`);
  if (${LOREM_RE.toString()}.test(src)) lorem.push(file);
  if (${TABLER_RE.toString()}.test(src)) tabler.push(file);
  if (${INLINE_STYLE_RE.toString()}.test(src)) inlineStyle.push(file);
}
if (thin.length) problems.push(\`\${thin.length} block(s) under ${MIN_LINES} non-blank lines (stub risk): \${thin.join(', ')}\`);
if (lorem.length) problems.push(\`\${lorem.length} block(s) contain placeholder copy: \${lorem.join(', ')}\`);
if (tabler.length) problems.push(\`\${tabler.length} block(s) import @tabler/icons-react (previews must use lucide-react): \${tabler.join(', ')}\`);
if (inlineStyle.length) problems.push(\`\${inlineStyle.length} block(s) use an inline style attribute for styling: \${inlineStyle.join(', ')}\`);

if (problems.length) {
  console.error('FAIL ' + problems.join('; '));
  process.exit(1);
}
console.log(\`problocks check passed: \${PROBLOCK_ENTRIES.length} manifest blocks resolve, \${files.size} block files, none thin/lorem/tabler/inline-styled\`);
`,
);

execFileSync(process.execPath, ['--experimental-strip-types', entry], { stdio: 'inherit' });
