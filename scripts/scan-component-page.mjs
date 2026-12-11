// Holds a component page's inspector to the shape the reference actually has.
//
// Read off manager.shadcndesign.com/components/button through the browser
// extension's accessibility tree on 2026-12-02. Before that reading the clone
// grouped the style rows its own way: Opacity and Background sat in Effects,
// the ring rows in Appearance, Transform did not exist at all, and the Style
// tab ended with a "Layer" section and a second utilities editor the reference
// does not have. Nothing caught it, because every row existed somewhere.
//
// Needs a server (`pnpm start --port 3100`); that is why it is scan-* and not
// check-*, which `pnpm check` globs and must stay runnable offline.
//
//   node scripts/scan-component-page.mjs

import { chromium } from "playwright";

const BASE = process.env.SHOOT_BASE ?? "http://localhost:3100";

/** The reference's Style tab on /components/button, section by section. */
const SECTIONS = {
  Layout: ["Flow", "Size", "Max size", "Min size", "Alignment", "Distribution", "Gap", "Padding", "Margin"],
  Typography: ["Text color", "Size", "Font family", "Weight", "Line height", "Tracking", "Text align", "Text transform"],
  Appearance: ["Opacity", "Radius", "Background", "Border color", "Border width", "Border style"],
  Effects: ["Shadow", "Backdrop blur", "Ring color", "Ring width", "Ring offset color", "Ring offset width"],
  Transform: ["Move", "Rotate", "Scale"],
};

/** Copy the reference shows on that page, each in its own element. */
const COPY = ["Reset a rule", "See Utilities", "More type options", "Add axis", "Manage variants"];

/** Its field labels are two letters wide, so they are not section rows. */
const SUB_FIELD = /^(W|H|Max W|Max H|Min W|Min H|X|Y)$/;

function readInspector() {
  const inspector = document.querySelector('[aria-label="Inspector"]');
  const sections = {};
  for (const section of inspector?.querySelectorAll("section,[role=region]") ?? []) {
    const title = section.firstElementChild?.textContent?.trim() ?? "";
    sections[title] = [...section.querySelectorAll("label, .truncate")]
      .map((element) => element.textContent.trim())
      .filter((text, index, all) => text && text.length < 24 && all.indexOf(text) === index);
  }
  return {
    sections,
    // The footer counts the rules governing the selected layer — its slot rule
    // plus the variant and size rules in effect, 3 for Button's root — against
    // the 15 the whole page declares in the toolbar.
    footer: [...(inspector?.querySelectorAll("span") ?? [])]
      .map((span) => span.textContent.trim())
      .filter((text) => /^\d+ rules?$/.test(text)),
    caption: document.querySelector('nav[aria-label="Breadcrumb"]')?.textContent?.trim() ?? "",
    copy: [...document.querySelectorAll("button,[aria-label]")].map(
      (element) => element.getAttribute("aria-label") || element.textContent.trim(),
    ),
  };
}

const browser = await chromium.launch({ channel: "chrome" });
let findings = 0;
const fail = (message) => {
  console.log(`  !!  ${message}`);
  findings += 1;
};

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  const crashes = [];
  page.on("pageerror", (error) => crashes.push(String(error).split("\n")[0].slice(0, 160)));

  await page.goto(new URL("/components/button", BASE).toString(), {
    waitUntil: "networkidle",
    timeout: 60_000,
  });
  // The root instance is selected by an effect, not on first paint.
  await page.waitForTimeout(1200);
  const seen = await page.evaluate(readInspector);

  for (const [title, want] of Object.entries(SECTIONS)) {
    const have = (seen.sections[title] ?? null)?.filter((row) => !SUB_FIELD.test(row));
    if (!have) {
      fail(`inspector has no "${title}" section`);
      continue;
    }
    const missing = want.filter((row) => !have.includes(row));
    const extra = have.filter((row) => !want.includes(row));
    if (missing.length) fail(`${title} is missing ${missing.join(", ")}`);
    if (extra.length) fail(`${title} has ${extra.join(", ")}, which the reference does not`);
    const order = have.filter((row) => want.includes(row));
    if (order.join("|") !== want.join("|") && !missing.length && !extra.length)
      fail(`${title} rows are in the order ${order.join(", ")}`);
  }

  // The reference's Style tab ends at Transform: no Layer section, and the
  // utilities editor lives on its own tab behind "See Utilities".
  for (const absent of ["Layer"])
    if (seen.sections[absent]) fail(`inspector still has a "${absent}" section`);

  for (const text of COPY)
    if (!seen.copy.includes(text)) fail(`"${text}" is not on the page`);

  if (seen.footer[0] !== "3 rules")
    fail(`footer reads ${JSON.stringify(seen.footer)}, the reference reads "3 rules"`);
  if (!seen.caption.includes("15 rules"))
    fail(`toolbar reads "${seen.caption}", the reference reads "Button 15 rules"`);

  // The matrix draws in the preview frame, so it is read there, not here.
  await page.evaluate(() => {
    [...document.querySelectorAll('[role="radio"]')]
      .find((radio) => radio.textContent.trim() === "Matrix")
      ?.click();
  });
  await page.waitForTimeout(1200);
  let grid = null;
  for (const frame of page.frames()) {
    const found = await frame
      .evaluate(() => {
        const element = document.querySelector('[role="grid"]');
        return element
          ? { label: element.getAttribute("aria-label"), rows: element.querySelectorAll('[role="row"]').length }
          : null;
      })
      .catch(() => null);
    if (found) grid = found;
  }
  if (grid?.label !== "Button variant matrix")
    fail(`matrix grid is labelled ${JSON.stringify(grid?.label ?? null)}`);
  if ((grid?.rows ?? 0) < 2) fail(`matrix drew ${grid?.rows ?? 0} rows`);

  while (crashes.length) fail(`uncaught: ${crashes.shift()}`);
  await context.close();
} finally {
  await browser.close();
}

console.log(
  findings === 0
    ? "component page scan passed: 5 style sections in the reference's rows and order, " +
        "its footer and toolbar counts, 5 pieces of its copy, and the labelled matrix"
    : `\ncomponent page scan found ${findings} issue(s)`,
);
process.exit(findings === 0 ? 0 : 1);
