// Screenshots a list of routes against a running dev/prod server, in either theme.
// Uses the system Google Chrome (channel) rather than Playwright's bundled Chromium:
// no 140 MB download, and none of the un-sandboxed pinned-Chromium CVE surface.
//
//   node scripts/shoot.mjs /icons /components/button
//   node scripts/shoot.mjs --theme dark --width 768 /overview
//   node scripts/shoot.mjs --both /overview /brand/lint
//
// Output: shots/<theme>/<slugified-route>@<width>.png

import { mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { chromium } from "playwright";

const DEFAULT_ROUTES = ["/overview", "/components/button", "/icons", "/brand/lint"];
const BASE = process.env.SHOOT_BASE ?? "http://localhost:3000";

function parseArgs(argv) {
  const opts = { themes: ["light"], width: 1440, height: 900, out: "shots" };
  const routes = [];
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--both") opts.themes = ["light", "dark"];
    else if (arg === "--theme") opts.themes = [argv[(i += 1)]];
    else if (arg === "--width") opts.width = Number(argv[(i += 1)]);
    else if (arg === "--height") opts.height = Number(argv[(i += 1)]);
    else if (arg === "--out") opts.out = argv[(i += 1)];
    else if (arg.startsWith("-")) throw new Error(`unknown flag ${arg}`);
    else routes.push(arg);
  }
  return { opts, routes: routes.length ? routes : DEFAULT_ROUTES };
}

const slug = (route) => (route.replace(/^\/+|\/+$/g, "") || "root").replace(/\//g, "_");

async function main() {
  const { opts, routes } = parseArgs(process.argv.slice(2));
  const browser = await chromium.launch({ channel: "chrome" });
  const shots = [];
  try {
    for (const theme of opts.themes) {
      const context = await browser.newContext({
        viewport: { width: opts.width, height: opts.height },
        deviceScaleFactor: 2,
        colorScheme: theme === "dark" ? "dark" : "light",
      });
      // next-themes reads localStorage before paint, so seed it to avoid a light flash.
      await context.addInitScript(`localStorage.setItem("theme", "${theme}")`);
      const page = await context.newPage();
      for (const route of routes) {
        const url = new URL(route, BASE).toString();
        const response = await page.goto(url, { waitUntil: "networkidle", timeout: 60_000 });
        const status = response?.status() ?? 0;
        if (status >= 400) throw new Error(`${route} returned ${status}`);
        await page.evaluate(() => document.fonts.ready);
        // The Next dev overlay renders into <nextjs-portal>; it is not part of the UI under test.
        await page.addStyleTag({ content: "nextjs-portal{display:none!important}" });
        const path = join(opts.out, theme, `${slug(route)}@${opts.width}.png`);
        await mkdir(dirname(path), { recursive: true });
        await page.screenshot({ path });
        shots.push(path);
        console.log(`${status}  ${path}`);
      }
      await context.close();
    }
  } finally {
    await browser.close();
  }
  console.log(`\n${shots.length} shot(s) in ${opts.out}/`);
}

await main();
