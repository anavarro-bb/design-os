// Every self-check in one command. New check-*.mjs files are picked up by the
// glob, so a check cannot be added and then forgotten.
import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const dir = new URL('.', import.meta.url).pathname;
const checks = readdirSync(dir)
  .filter((name) => name.startsWith('check-') && name.endsWith('.mjs') && name !== 'check-all.mjs')
  .sort();

let failed = 0;
for (const check of checks) {
  try {
    const out = execFileSync(process.execPath, [join(dir, check)], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    const line = out.trim().split('\n').filter(Boolean).pop() ?? 'passed';
    console.log(`  ok  ${check.replace(/^check-|\.mjs$/g, '')} — ${line}`);
  } catch (error) {
    failed += 1;
    const detail = `${error.stdout ?? ''}${error.stderr ?? ''}`.trim().split('\n').slice(-3).join(' ');
    console.error(`FAIL  ${check} — ${detail}`);
  }
}

console.log(`${checks.length - failed}/${checks.length} checks passed`);
process.exit(failed === 0 ? 0 : 1);
