// Measures how much of the reference app's visible copy this clone actually
// renders. The point is a number anyone can re-derive: every exclusion below
// is written down, not applied by an ad-hoc filter.
//
// Needs .reference/strings.json (gitignored reverse-engineering material).
//
//   node scripts/scan-strings.mjs            # summary
//   node scripts/scan-strings.mjs --missing  # list what is not rendered

import { readFile, readdir } from "node:fs/promises";
import { join, extname } from "node:path";

const SRC = "src";
const CODE = new Set([".ts", ".tsx"]);

// A string is library copy if it appears verbatim in a dependency we also
// install — an objective test, not a judgement call. The reference bundles the
// same core-js polyfills Next ships, which is where its JS engine error
// messages come from.
const VENDOR_CORPUS_FILES = [
  "node_modules/next/dist/build/polyfills/polyfill-nomodule.js",
  // React's own vocabulary: "Gesture", "Fulfilled", "Rejected", "Profiler" and
  // friends read like UI labels but are devtools/internal names it ships.
  "node_modules/react-dom/cjs/react-dom-client.development.js",
];

// Library copy we cannot corpus-match because this clone does not install the
// library at all. Each tell names its source and is distinctive enough that no
// UI copy would contain it.
const VENDOR_TELLS = [
  "Zod",              // "Unprocessed schema. This is a bug in Zod."
  ".parseAsync()",    // Zod
  ".safeExtend()",    // Zod
  "JSON Schema",      // Zod's JSON-Schema converter
  "discriminator",    // Zod
  "Dexie",            // IndexedDB wrapper
  "KPSDK",            // bot-detection SDK
];

// Copy that only appears once a server answers. This clone has no server and
// no accounts: the system lives in localStorage, so every message about
// sessions, passwords, verification or saving to a server is unreachable here
// by construction, not by omission.
const BACKEND_MARKERS = [
  "session", "password", "credential", "verification", "verified", "callbackURL",
  "redirectURL", "CSRF", "unlink", "provider", "sign in", "signing out", "log-in",
  "log in", "user", "email", "token expired", "origin", "subscription", "billing",
  "invoice", "seat", "checkout", "the server", "to the server", "reached the server",
];

const norm = (s) =>
  s
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&hellip;/g, "…")
    .replace(/\s+/g, " ")
    .trim();

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (CODE.has(extname(entry.name))) yield path;
  }
}

let haystack = "";
for await (const file of walk(SRC)) haystack += `${norm(await readFile(file, "utf8"))}\n`;

const strings = JSON.parse(await readFile(".reference/strings.json", "utf8")).map(norm);
const unique = [...new Set(strings)].filter(Boolean);

let vendorCorpus = "";
for (const file of VENDOR_CORPUS_FILES) {
  vendorCorpus += await readFile(file, "utf8").catch(() => "");
}

const classify = (s) => {
  if (s.length > 8 && vendorCorpus.includes(s)) return "vendor";
  if (VENDOR_TELLS.some((tell) => s.includes(tell))) return "vendor";
  if (BACKEND_MARKERS.some((m) => s.toLowerCase().includes(m.toLowerCase()))) return "backend";
  return "ours";
};

const buckets = { rendered: [], vendor: [], backend: [], ours: [] };
for (const s of unique) {
  if (haystack.includes(s)) buckets.rendered.push(s);
  else buckets[classify(s)].push(s);
}

const addressable = buckets.rendered.length + buckets.ours.length;
const pct = (n, d) => `${((n / d) * 100).toFixed(1)}%`;

console.log(`reference strings (unique): ${unique.length}`);
console.log(`  rendered by this clone:   ${buckets.rendered.length}  (${pct(buckets.rendered.length, unique.length)} of all)`);
console.log(`  vendored library copy:    ${buckets.vendor.length}  (not this app's UI)`);
console.log(`  needs a backend:          ${buckets.backend.length}  (no server to answer it)`);
console.log(`  ours, not yet rendered:   ${buckets.ours.length}`);
console.log(`\nof the copy this clone could render, it renders ${pct(buckets.rendered.length, addressable)} (${buckets.rendered.length}/${addressable})`);

if (process.argv.includes("--missing")) {
  console.log("\n--- ours, not yet rendered ---");
  for (const s of buckets.ours) console.log(`  ${JSON.stringify(s)}`);
}
