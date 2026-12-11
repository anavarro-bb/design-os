// Self-check for the globals.css reader: a known stylesheet must produce a known review.
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const sample = `
:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --radius: 10px;
  --spacing: 0.25rem;
  --font-sans: Inter, sans-serif;
}
.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
}
`;

const dir = mkdtempSync(join(tmpdir(), 'css-import-'));
const entry = join(dir, 'check.ts');
writeFileSync(
  entry,
  `import { reviewCss, reviewIsEmpty } from ${JSON.stringify(
    new URL('../src/lib/css-import.ts', import.meta.url).pathname,
  )};
const review = reviewCss(${JSON.stringify(sample)});
const problems: string[] = [];
if (Object.keys(review.light).length !== 3) problems.push('light tokens: ' + Object.keys(review.light).length);
if (Object.keys(review.dark).length !== 2) problems.push('dark tokens: ' + Object.keys(review.dark).length);
if (review.radius !== 0.625) problems.push('radius: ' + review.radius);
if (review.spacing !== 0.25) problems.push('spacing: ' + review.spacing);
if (review.ignored !== 3) problems.push('ignored: ' + review.ignored);
if (reviewIsEmpty(review)) problems.push('review reported empty');
if (problems.length) { console.error('FAIL ' + problems.join(', ')); process.exit(1); }
console.log('css-import check passed: 3 light, 2 dark, radius 0.625rem from 10px, spacing 0.25rem');
`,
);

execFileSync(process.execPath, ['--experimental-strip-types', entry], { stdio: 'inherit' });
