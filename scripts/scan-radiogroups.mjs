// Every radiogroup in the app must behave like one: the arrow keys move
// between its options and select as they go, wrapping at both ends, and only
// the selected option is in the tab order.
//
// The reference builds its segmented controls out of real radios — its
// Demo/Matrix toggle is a `radiogroup "Preview view"` and its inspector tabs a
// `radiogroup "Inspector tab"`, both read off its own accessibility tree (see
// .reference/component-page-a11y.txt). Here they were plain buttons: the roles
// were right on some, but no arrow key did anything, so the keyboard UX
// differed on every segmented control in the app. IconButton also dropped the
// props a caller passed it, because a JSX spread is not excess-property
// checked — it compiled and did nothing.
//
// Needs a server (`pnpm start --port 3100`); that is why it is scan-* and not
// check-*, which `pnpm check` globs and must stay runnable offline.
//
//   node scripts/scan-radiogroups.mjs

import { chromium } from "playwright";

const BASE = process.env.SHOOT_BASE ?? "http://localhost:3100";

/** Routes whose radiogroups differ: the component page carries the two the
 *  reference names plus the inspector's own, /brand/problocks the viewport
 *  switch, and the token pages their alignment and align/transform groups. */
const ROUTES = ["/components/button", "/brand/problocks/landing/banners", "/typography", "/controls"];

/** The names the reference gives the two it shows, which must not drift. */
const NAMED = { "/components/button": ["Preview view", "Inspector tab"] };

const browser = await chromium.launch({ channel: "chrome" });
let findings = 0;
const fail = (message) => {
  console.log(`  !!  ${message}`);
  findings += 1;
};

/** Reads one group: its name, its options, which is checked, its tab stops. */
function readGroups() {
  return [...document.querySelectorAll("[role=radiogroup]")].map((group) => {
    const options = [...group.querySelectorAll("[role=radio]")];
    return {
      name: group.getAttribute("aria-label") ?? "",
      options: options.map((option) => option.getAttribute("aria-label") || option.textContent.trim()),
      checked: options.findIndex((option) => option.getAttribute("aria-checked") === "true"),
      tabStops: options.filter((option) => option.getAttribute("tabindex") === "0").length,
      pressed: options.filter((option) => option.hasAttribute("aria-pressed")).length,
      // A group whose options sit on more than one line is a positional grid
      // (the inspector's 3x3 Alignment control): there the arrows move in two
      // dimensions and clamp at the edges, because wrapping from "Top right"
      // to "Left" would not mean anything. Everything else is a single row
      // that wraps.
      rows: new Set(options.map((option) => Math.round(option.getBoundingClientRect().top))).size,
    };
  });
}

try {
  const context = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const page = await context.newPage();
  const crashes = [];
  page.on("pageerror", (error) => crashes.push(String(error).split("\n")[0].slice(0, 160)));

  let checked = 0;
  for (const route of ROUTES) {
    await page.goto(new URL(route, BASE).toString(), { waitUntil: "networkidle", timeout: 60_000 });
    // The inspector selects the page's root layer from an effect, not on paint.
    await page.waitForTimeout(1200);

    if (await page.locator("[role=tablist]").count())
      fail(`${route} renders a tablist; the reference's tab strips are radiogroups`);

    for (const want of NAMED[route] ?? [])
      if (!(await page.locator(`[role=radiogroup][aria-label="${want}"]`).count()))
        fail(`${route} has no radiogroup named "${want}"`);

    for (const group of await page.evaluate(readGroups)) {
      // A group of one has nothing to move between, and an empty one is a
      // container the page has not filled yet.
      if (group.options.length < 2) continue;
      const where = `${route} "${group.name}"`;
      checked += 1;
      if (!group.name) fail(`${where} — a radiogroup with no name`);
      if (group.tabStops !== 1) fail(`${where} has ${group.tabStops} tab stops, not 1`);
      // Pressed and checked contradict each other: the group reports selection.
      if (group.pressed) fail(`${where} has ${group.pressed} option(s) with aria-pressed`);

      const select = async (index) => {
        await page
          .locator(`[role=radiogroup][aria-label="${group.name}"] [role=radio]`)
          .nth(index)
          .click();
        await page.waitForTimeout(300);
      };
      const checkedNow = async () =>
        (await page.evaluate((name) => {
          const owner = document.querySelector(`[role=radiogroup][aria-label="${name}"]`);
          const options = [...(owner?.querySelectorAll("[role=radio]") ?? [])];
          return options.findIndex((option) => option.getAttribute("aria-checked") === "true");
        }, group.name));

      await select(0);
      if ((await checkedNow()) !== 0) {
        fail(`${where} — clicking its first option did not select it`);
        continue;
      }
      await page.keyboard.press("ArrowRight");
      await page.waitForTimeout(350);
      if ((await checkedNow()) !== 1) fail(`${where} — ArrowRight did not move the selection`);

      await select(group.options.length - 1);
      await page.keyboard.press("ArrowRight");
      await page.waitForTimeout(350);
      const last = group.options.length - 1;
      if (group.rows > 1) {
        // A grid clamps: the last cell is the bottom right corner.
        if ((await checkedNow()) !== last)
          fail(`${where} — a ${group.rows}-row grid should clamp at its last option`);
        // and its down arrow has to reach another row at all
        await select(0);
        await page.keyboard.press("ArrowDown");
        await page.waitForTimeout(350);
        if ((await checkedNow()) === 0) fail(`${where} — ArrowDown did not move in the grid`);
      } else if ((await checkedNow()) !== 0) {
        fail(`${where} — ArrowRight off the end did not wrap`);
      }
    }

    while (crashes.length) fail(`${route} — uncaught: ${crashes.shift()}`);
  }

  await context.close();
  console.log(
    findings === 0
      ? `radiogroup scan passed: ${checked} groups across ${ROUTES.length} routes, each arrow-navigable, wrapping, with one tab stop`
      : `\nradiogroup scan found ${findings} issue(s)`,
  );
} finally {
  await browser.close();
}

process.exit(findings === 0 ? 0 : 1);
