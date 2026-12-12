import { createRequire } from "node:module";
import { existsSync } from "node:fs";
import assert from "node:assert/strict";

const load = createRequire(import.meta.url);
const { chromium } = load("playwright");
const axe = load.resolve("axe-core/axe.min.js");
const origin = "http://127.0.0.1:3000";
const url = new URL(process.argv[2] ?? "/", origin);
assert.equal(url.origin, origin, "Use a local Pathly route");
const browser = await chromium.launch({
  executablePath: existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined,
});
try {
  for (const width of [320, 1280]) {
    for (const colorScheme of ["light", "dark"]) {
      const page = await browser.newPage({
        viewport: { width, height: 900 }, colorScheme, reducedMotion: "reduce",
      });
      const response = await page.goto(url.href, { waitUntil: "domcontentloaded", timeout: 60000 });
      assert.equal(response.status(), 200);
      await page.locator("main").first().waitFor();
      await page.waitForFunction(theme => document.documentElement.classList.contains(theme), colorScheme);
      await page.addScriptTag({ path: axe });
      const audit = await page.evaluate(async () => {
        await document.fonts.ready;
        const { violations, incomplete } = await window.axe.run(document, {
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
        });
        return {
          overflow: document.documentElement.scrollWidth > innerWidth,
          review: incomplete.map(rule => rule.id),
          violations: violations.map(rule => ({
            id: rule.id, count: rule.nodes.length, example: rule.nodes[0].target,
          })),
        };
      });
      console.log(width, colorScheme, JSON.stringify(audit));
      if (audit.overflow || audit.violations.length) process.exitCode = 1;
      await page.close();
    }
  }
} finally {
  await browser.close();
}
