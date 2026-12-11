// Visits every shell route in both themes and reports layout breakage that a
// screenshot would only show if you happened to look at the right pixel:
// horizontal page overflow, and text clipped by a box too small for it.
//
// Needs a server (`pnpm start --port 3100`); that is why it is scan-* and not
// check-*, which `pnpm check` globs and must stay runnable offline.
//
//   node scripts/scan-layout.mjs                 # 1440, both themes
//   node scripts/scan-layout.mjs --width 1024

import { chromium } from "playwright";

const BASE = process.env.SHOOT_BASE ?? "http://localhost:3100";
const ROUTES = [
  "/overview", "/style", "/color", "/typography", "/radius", "/shadow",
  "/spacing", "/controls", "/icons", "/brand", "/brand/lint", "/brand/problocks",
  // One ProBlocks category stands in for all 60: they share one page module,
  // and banners is the densest short-copy category (6 blocks, chips and bars).
  "/brand/problocks/landing/banners",
  "/components", "/components/button", "/updates",
  "/account", "/account/plans", "/account/team", "/connect",
];

const width = Number(process.argv[process.argv.indexOf("--width") + 1]) || 1440;

/** Runs in the page: finds text the box is too small to show. */
function findClipped() {
  const bad = [];
  if (document.documentElement.scrollWidth > window.innerWidth + 1) {
    bad.push({
      kind: "page-overflow",
      detail: `${document.documentElement.scrollWidth}px wide in a ${window.innerWidth}px viewport`,
    });
  }
  for (const el of document.querySelectorAll("body *")) {
    // An input keeps its text in `value`, so textContent alone misses a field
    // too narrow for the value it holds. Only the types that draw their value
    // as text count: a range slider's input holds a number it never renders.
    const TEXTUAL = new Set(["text", "search", "url", "tel", "email", "number", "password"]);
    const isField =
      el instanceof HTMLTextAreaElement ||
      (el instanceof HTMLInputElement && TEXTUAL.has(el.type));
    if (el instanceof HTMLInputElement && !isField) continue;
    const text = (isField ? el.value : el.textContent)?.trim() ?? "";
    if (!text || (!isField && el.children.length > 0)) continue; // leaf text nodes only
    // A property field is narrow on purpose and scrolls a long CSS value
    // (`0px 1px 3px 0px oklch(...)`). A short value always fitting is the real
    // invariant: anything that brief being cut is a sizing bug.
    if (isField && text.length > 6) continue;
    // sr-only and friends are a 1px box on purpose; they are hidden, not clipped.
    if (el.clientWidth <= 1 || el.clientHeight <= 1) continue;
    const style = getComputedStyle(el);
    if (style.overflow === "visible" && style.overflowX === "visible") continue;
    // `truncate` (text-overflow: ellipsis) clips on purpose and shows a "…".
    if (style.textOverflow === "ellipsis") continue;
    if (el.scrollWidth > el.clientWidth + 1) {
      bad.push({
        kind: "clipped-text",
        detail: `"${text.slice(0, 40)}" needs ${el.scrollWidth}px, has ${el.clientWidth}px`,
        selector: el.tagName.toLowerCase() + (el.className ? `.${String(el.className).split(" ")[0]}` : ""),
      });
    }
  }
  return bad;
}

const browser = await chromium.launch({ channel: "chrome" });
let findings = 0;
try {
  for (const theme of ["light", "dark"]) {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    await context.addInitScript(`localStorage.setItem("theme", "${theme}")`);
    const page = await context.newPage();
    // An uncaught throw tears the tree down and leaves a blank shell — the way
    // the cmdk bug read as "Cmd-K does nothing". Nothing else here would see it.
    const crashes = [];
    page.on("pageerror", (err) => crashes.push(String(err).split("\n")[0].slice(0, 160)));
    for (const route of ROUTES) {
      const response = await page.goto(new URL(route, BASE).toString(), {
        waitUntil: "networkidle",
        timeout: 60_000,
      });
      const status = response?.status() ?? 0;
      if (status >= 400) {
        console.log(`  !!  ${theme} ${route} — HTTP ${status}`);
        findings += 1;
        continue;
      }
      await page.evaluate(() => document.fonts.ready);
      for (const issue of await page.evaluate(findClipped)) {
        console.log(`  !!  ${theme} ${route} — ${issue.kind}: ${issue.detail}${issue.selector ? ` (${issue.selector})` : ""}`);
        findings += 1;
      }
      while (crashes.length) {
        console.log(`  !!  ${theme} ${route} — uncaught: ${crashes.shift()}`);
        findings += 1;
      }
    }

    // Cmd-K is a headline feature and broke silently once: the palette mounts
    // cmdk primitives, which throw if they are not inside a Command root.
    await page.keyboard.press("Meta+k");
    await page.waitForTimeout(600);
    const opened = await page.evaluate(() =>
      [...document.querySelectorAll("input")].some((i) => /command/i.test(i.placeholder || "")),
    );
    if (!opened) {
      console.log(`  !!  ${theme} — Cmd-K did not open the command palette`);
      findings += 1;
    }
    while (crashes.length) {
      console.log(`  !!  ${theme} command palette — uncaught: ${crashes.shift()}`);
      findings += 1;
    }
    await context.close();
  }
} finally {
  await browser.close();
}

console.log(
  findings === 0
    ? `layout scan passed: ${ROUTES.length} routes x 2 themes at ${width}px, no overflow and no clipped text`
    : `\nlayout scan found ${findings} issue(s) at ${width}px`,
);
process.exit(findings === 0 ? 0 : 1);
