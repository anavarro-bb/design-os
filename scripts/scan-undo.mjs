// An editor's Undo has to cover its own edits.
//
// Inspector layer edits did not reach the history at all: setClasses() wrote
// the rendered element and its own store, never the system store, so Undo
// stayed disabled after a visible change and the change was lost on reload.
// Routing it through the marker override fixed the history but exposed a
// second bug: with the element written directly as well, the pristine class
// list marker-classes.ts remembers was poisoned, so an Undo that correctly
// removed the override had nothing to restore and the canvas kept the edit
// while the store said otherwise.
//
// Both are checked here on the real thing: the class set AND the computed
// style have to come back, because matching classes in a different order can
// still paint differently when two of them touch the same property.
//
// Needs a server (`pnpm start --port 3100`); that is why it is scan-* and not
// check-*, which `pnpm check` globs and must stay runnable offline.
//
//   node scripts/scan-undo.mjs

import { chromium } from "playwright";

const BASE = process.env.SHOOT_BASE ?? "http://localhost:3100";

/** The preview is a real iframe, so the edited element lives in its document. */
function readRoot() {
  const frame = document.querySelector("iframe");
  const root = frame?.contentDocument?.querySelector('.preview [data-slot="button"]');
  if (!root) return null;
  const style = getComputedStyle(root);
  return {
    classes: [...new Set(root.className.split(/\s+/).filter(Boolean))].sort().join(" "),
    order: root.className.trim(),
    paint: {
      alignItems: style.alignItems,
      justifyContent: style.justifyContent,
      borderRadius: style.borderRadius,
      backgroundColor: style.backgroundColor,
      padding: style.padding,
    },
  };
}

const browser = await chromium.launch({ channel: "chrome" });
let findings = 0;
const fail = (message) => {
  console.log(`  !!  ${message}`);
  findings += 1;
};

try {
  const context = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const page = await context.newPage();
  const crashes = [];
  page.on("pageerror", (error) => crashes.push(String(error).split("\n")[0].slice(0, 160)));

  await page.goto(new URL("/components/button", BASE).toString(), {
    waitUntil: "networkidle",
    timeout: 60_000,
  });
  // The root layer is selected from an effect, not on first paint.
  await page.waitForTimeout(1400);

  const undo = page.locator('[aria-label="Undo"]');
  const redo = page.locator('[aria-label="Redo"]');
  if (!(await undo.isDisabled())) fail("Undo is enabled on a clean page");

  const before = await page.evaluate(readRoot);
  if (!before) {
    fail("no button root in the preview frame, so nothing could be edited");
  } else {
    // A real edit through the inspector: the alignment grid's last cell.
    await page.locator('[role=radiogroup][aria-label="Alignment"] [role=radio]').nth(8).click();
    await page.waitForTimeout(800);
    const edited = await page.evaluate(readRoot);
    if (edited.classes === before.classes) fail("the inspector edit never reached the preview");
    const tracked = !(await undo.isDisabled());
    if (!tracked) fail("Undo is still disabled after a visible edit, so the edit never entered the history");

    if (tracked) await undo.click();
    await page.waitForTimeout(900);
    const undone = await page.evaluate(readRoot);
    if (tracked && undone.classes !== before.classes) {
      const gained = undone.classes.split(" ").filter((c) => !before.classes.includes(c));
      const lost = before.classes.split(" ").filter((c) => !undone.classes.includes(c));
      fail(`Undo left ${JSON.stringify(gained)} and lost ${JSON.stringify(lost)}`);
    }
    if (tracked && JSON.stringify(undone.paint) !== JSON.stringify(before.paint))
      fail(`Undo repainted differently: ${JSON.stringify(undone.paint)} vs ${JSON.stringify(before.paint)}`);
    if (tracked && undone.order !== before.order) fail("Undo restored the classes in a different order");

    if (!tracked) {
      // nothing to redo
    } else if (await redo.isDisabled()) {
      fail("Redo is disabled after an undo");
    } else {
      await redo.click();
      await page.waitForTimeout(900);
      const redone = await page.evaluate(readRoot);
      if (redone.classes !== edited.classes) fail("Redo did not put the edit back");
    }

    // An edit that only ever touched the DOM vanished on reload.
    await page.locator('[role=radiogroup][aria-label="Alignment"] [role=radio]').nth(8).click();
    await page.waitForTimeout(800);
    await page.reload({ waitUntil: "networkidle", timeout: 60_000 });
    await page.waitForTimeout(1500);
    const reloaded = await page.evaluate(readRoot);
    if (reloaded?.paint.alignItems !== "flex-end")
      fail(`the edit did not survive a reload (align-items: ${reloaded?.paint.alignItems})`);
  }

  while (crashes.length) fail(`uncaught: ${crashes.shift()}`);
  await context.close();
} finally {
  await browser.close();
}

console.log(
  findings === 0
    ? "undo scan passed: an inspector layer edit reaches the preview, enters the history, " +
        "comes back identically in classes, order and computed style, redoes, and survives a reload"
    : `\nundo scan found ${findings} issue(s)`,
);
process.exit(findings === 0 ? 0 : 1);
