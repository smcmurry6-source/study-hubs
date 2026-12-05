// Screenshots of the contact sheet (build.mjs --preview first): one PNG per figure and theme, for looking at a figure
// while it's drawn and for the PR.   node tools/figures/review-of-systems/shoot.mjs <out dir> [id,id...] [--scale=2]
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
/* the preinstalled Playwright (or PLAYWRIGHT_PATH), as the smoke test finds it */
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || "playwright");
const out = resolve(process.argv[2] || join(HERE, "dist", "shots"));
const ids = (process.argv[3] && !process.argv[3].startsWith("--")) ? process.argv[3].split(",") : null;
const sc = +((process.argv.find((a) => a.startsWith("--scale=")) || "--scale=1").slice(8));
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (const theme of ["light", "dark"]) {
  const page = await browser.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: sc });
  await page.goto("file://" + join(HERE, "dist", `sheet-${theme}.html`));
  await page.waitForTimeout(300);
  for (const el of await page.$$("section.sheet")) {
    const id = await el.getAttribute("id");
    if (ids && !ids.includes(id)) continue;
    await el.screenshot({ path: join(out, `${id}-${theme}.png`) });
  }
  await page.close();
}
await browser.close();
console.log("wrote", out);
