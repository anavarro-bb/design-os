// Clicks every control on a route and fails the ones that change nothing.
//
// "al hacer click en los botones no pasa nada, no cambian de state muchas
// veces" — the recurring complaint about this clone, and the recurring kind of
// bug behind it: a control that renders, is enabled, stores its value
// faithfully and moves nothing on screen. 32 of them have been found and fixed
// by hand so far (18 on the board, 10 in demos, 4 in the chrome, the ProBlocks
// "Upgrade" button on 377 blocks, IconButton dropping every prop it was
// passed). Each was found by someone happening to click it.
//
// Each control is clicked in its own freshly loaded page, so one click cannot
// mask or cause another, and "changed" is read as broadly as the browser
// allows: the rendered DOM, storage, the URL, the open-dialog set, focus, or
// the control's own ARIA state. A control that changes none of those did
// nothing a user could perceive.
//
// Focus is deliberately NOT evidence. Clicking a <button> focuses it, so a
// snapshot that read document.activeElement reported a change for every
// control and the scan could not fail — the first version of this file had
// exactly that bug and passed 20 for 20.
//
// Needs a server (`pnpm start --port 3100`); that is why it is scan-* and not
// check-*, which `pnpm check` globs and must stay runnable offline.
//
// Pages are waited for with domcontentloaded, not networkidle: /components
// never settles about one run in three in this environment, and the page is
// interactive long before that.
//
//   node scripts/scan-dead-controls.mjs
//   node scripts/scan-dead-controls.mjs --route /overview
//   node scripts/scan-dead-controls.mjs --limit 40

import { chromium } from "playwright";

const BASE = process.env.SHOOT_BASE ?? "http://localhost:3100";

const ROUTES = [
  "/overview", "/style", "/color", "/typography", "/radius", "/shadow",
  "/spacing", "/controls", "/icons", "/brand", "/brand/lint",
  "/brand/problocks", "/components", "/components/button", "/updates",
  "/account", "/account/plans", "/account/team", "/connect",
];

/** Controls whose effect is outside the page, so the page is right to be
 *  unchanged. Matched against the accessible name, case-insensitively. */
const OUTSIDE_THE_PAGE = [
  /^copy\b/i,             // writes the clipboard; its own label flip is checked separately
  /^(download|export)\b/i, // starts a file download
  /^(open|view) in\b/i,    // leaves for another origin
  /^sign in with\b/i,      // third-party redirect
];

/** Controls that are a no-op by design in the state a freshly loaded page is
 *  in, so clicking one proves nothing either way:
 *   - a reset, when its value is already the style default. Resets are checked
 *     the other way round instead, after a real change (see resetsWork below).
 *   - a resize handle, which answers a drag, not a click. */
const BY_DESIGN = [/^reset\b/i, /^resize\b/i];

/** A control that is meant to be a no-op when it is already in that state:
 *  clicking the selected radio, or a disabled-looking-but-enabled current plan. */
const IDEMPOTENT = ['[aria-checked="true"]', '[aria-selected="true"]', '[aria-current]'];

/** Attributes that make a control stateful, so clicking it has to show. */
const STATEFUL = ["aria-checked", "aria-pressed", "aria-expanded", "aria-selected", "data-state"];

const arg = (name, fallback) => {
  const at = process.argv.indexOf(name);
  return at === -1 ? fallback : process.argv[at + 1];
};
const routes = arg("--route") ? [arg("--route")] : ROUTES;
const limit = Number(arg("--limit", "0")) || Infinity;

/** What a user could perceive, in one string. */
function snapshot() {
  const frame = document.querySelector("iframe");
  let inner = "";
  try {
    inner = frame?.contentDocument?.body?.innerHTML ?? "";
  } catch {
    inner = "";
  }
  const open = [...document.querySelectorAll("[role=dialog],[role=menu],[role=listbox],[data-open]")].length;
  return JSON.stringify({
    // Lengths, not the markup: a full diff is enormous and a changed length or
    // a changed class list is enough to say something moved.
    dom: document.body.innerHTML.length,
    classes: [...document.querySelectorAll("[class]")].length,
    inner: inner.length,
    open,
    url: location.href,
    storage: Object.entries(localStorage).map(([key, value]) => `${key}=${String(value).length}`).sort().join("|"),
    theme: document.documentElement.className,
  });
}

/** Everything a user can click, in DOM order, with a selector to find it again
 *  in a fresh page. */
function listControls({ idempotent, stateful }) {
  const out = [];
  const nodes = document.querySelectorAll(
    "button, [role=radio], [role=switch], [role=tab], [role=menuitem], [role=checkbox], a:not([href])",
  );
  for (const node of nodes) {
    if (node.hasAttribute("disabled") || node.getAttribute("aria-disabled") === "true") continue;
    const box = node.getBoundingClientRect();
    if (box.width < 2 || box.height < 2) continue;
    if (idempotent.some((selector) => node.matches(selector))) continue;
    // A control inside the preview is part of a design sample. A stateful one
    // still has to answer a click — a Switch that never toggles is the bug
    // this scan is for — but a plain call-to-action in a marketing banner
    // ("Browse blocks") has nowhere to go and is right to be inert.
    const inPreview = Boolean(node.closest(".preview, [data-preview-frame]"));
    const hasState = stateful.some((attribute) => node.hasAttribute(attribute));
    if (inPreview && !hasState) continue;
    out.push({
      name: (node.getAttribute("aria-label") || node.textContent.trim() || node.getAttribute("title") || "")
        .replace(/\s+/g, " ")
        .slice(0, 48),
      index: [...nodes].indexOf(node),
    });
  }
  return out;
}

const browser = await chromium.launch({ channel: "chrome" });
let findings = 0;
let clicked = 0;

try {
  const context = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const page = await context.newPage();
  // A dialog would block every later command in the session.
  page.on("dialog", (dialog) => dialog.dismiss().catch(() => {}));

  for (const route of routes) {
    const url = new URL(route, BASE).toString();
    let controls;
    try {
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60_000 });
      await page.waitForTimeout(1200);
      controls = (await page.evaluate(listControls, { idempotent: IDEMPOTENT, stateful: STATEFUL })).slice(0, limit);
    } catch (error) {
      // A route that will not load is a finding, not a reason to stop and
      // leave every later route unchecked.
      console.log(`  !!  ${route} — did not load: ${String(error).split("\n")[0].slice(0, 100)}`);
      findings += 1;
      continue;
    }

    for (const control of controls) {
      if (OUTSIDE_THE_PAGE.some((pattern) => pattern.test(control.name))) continue;
      if (BY_DESIGN.some((pattern) => pattern.test(control.name))) continue;

      // Fresh page per control: one click must not mask or cause another.
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60_000 });
      await page.waitForTimeout(700);
      const before = await page.evaluate(snapshot);
      const own = (index) => {
        const nodes = document.querySelectorAll(
          "button, [role=radio], [role=switch], [role=tab], [role=menuitem], [role=checkbox], a:not([href])",
        );
        const node = nodes[index];
        if (!node) return null;
        return ["aria-expanded", "aria-checked", "aria-pressed", "aria-selected", "data-state"]
          .map((attribute) => `${attribute}=${node.getAttribute(attribute) ?? ""}`)
          .join("|");
      };
      const stateBefore = await page.evaluate(own, control.index);
      const hit = await page.evaluate((index) => {
        const nodes = document.querySelectorAll(
          "button, [role=radio], [role=switch], [role=tab], [role=menuitem], [role=checkbox], a:not([href])",
        );
        const node = nodes[index];
        if (!node) return false;
        node.scrollIntoView({ block: "center" });
        node.click();
        return true;
      }, control.index);
      if (!hit) continue;
      clicked += 1;
      await page.waitForTimeout(650);
      const after = await page.evaluate(snapshot);
      const stateAfter = await page.evaluate(own, control.index);
      // A collapsible that opens an empty section moves almost nothing in the
      // page but does flip its own aria-expanded, which a screen reader reads.
      // That counts.
      if (before === after && stateBefore === stateAfter) {
        console.log(`  !!  ${route} — "${control.name || `control #${control.index}`}" changed nothing`);
        findings += 1;
      }
    }
  }

  // Resets are skipped above because an unmodified value has nothing to reset.
  // Prove the other direction once: change a real value, then reset it.
  await page.goto(new URL("/components/button", BASE).toString(), {
    waitUntil: "domcontentloaded",
    timeout: 60_000,
  });
  await page.waitForTimeout(1200);
  const gap = page.getByLabel("Gap", { exact: true }).first();
  if (await gap.count()) {
    await gap.fill("7");
    await gap.press("Enter");
    await page.waitForTimeout(500);
    const changed = await gap.inputValue();
    await page.locator('[aria-label^="Reset gap"]').first().click();
    await page.waitForTimeout(500);
    const reset = await gap.inputValue();
    if (changed !== "7") fail(`the Gap field did not take a value (read "${changed}")`);
    else if (reset === "7") fail("the Gap reset left the value it was asked to clear");
    else console.log(`  ok  reset: Gap 7 -> ${reset === "" ? "(empty)" : reset}`);
  } else {
    fail("no Gap field on /components/button, so no reset could be proved");
  }

  await context.close();
} finally {
  await browser.close();
}

console.log(
  findings === 0
    ? `dead control scan passed: ${clicked} controls across ${routes.length} route(s), every one changed something`
    : `\ndead control scan found ${findings} control(s) that do nothing, out of ${clicked}`,
);
process.exit(findings === 0 ? 0 : 1);
