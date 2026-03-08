import { chromium } from "@playwright/test";

const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 375, height: 812 },
];

const pages = [
  { name: "homepage-blog", url: "http://localhost:3000/#blog" },
  { name: "blog-listing", url: "http://localhost:3000/blog" },
  { name: "post-janitor", url: "http://localhost:3000/blog/janitor-who-owned-the-building" },
  { name: "post-hunting-bugs", url: "http://localhost:3000/blog/stopped-hunting-started-building" },
  { name: "post-chess", url: "http://localhost:3000/blog/chess-threat-modeling" },
  { name: "post-supply-chain", url: "http://localhost:3000/blog/72-hours-supply-chain-attack" },
  { name: "post-honeypot", url: "http://localhost:3000/blog/honeypot-that-fought-back" },
];

async function main() {
  const browser = await chromium.launch();

  for (const vp of viewports) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
    });
    const page = await context.newPage();

    for (const pg of pages) {
      await page.goto(pg.url, { waitUntil: "networkidle" });
      await page.waitForTimeout(1000);

      if (pg.url.includes("#blog")) {
        const blogSection = page.locator("#blog");
        await blogSection.scrollIntoViewIfNeeded();
        await page.waitForTimeout(500);
      }

      await page.screenshot({
        path: `docs/screenshots/${pg.name}-${vp.name}.png`,
        fullPage: !pg.url.includes("#blog"),
      });
      console.log(`✓ ${pg.name}-${vp.name}.png`);
    }

    await context.close();
  }

  await browser.close();
  console.log("Done!");
}

main();
