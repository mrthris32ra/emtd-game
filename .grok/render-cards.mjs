import { chromium } from "playwright";
import { pathToFileURL } from "node:url";

const browser = await chromium.launch({
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

async function shoot(htmlName, outPath, width, height) {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: 1,
  });
  const url = pathToFileURL(`/workspace/.grok/${htmlName}`).href;
  await page.goto(url, { waitUntil: "load" });
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  const font = await page.evaluate(() => {
    const el = document.querySelector(".line");
    return el ? getComputedStyle(el).fontFamily : "n/a";
  });
  const box = await page.locator(".lockup").count()
    ? await page.locator(".lockup").boundingBox()
    : null;
  await page.screenshot({ path: outPath, type: "png" });
  await page.close();
  console.log(htmlName, font, JSON.stringify(box));
}

await shoot("og-card.html", "/workspace/.grok/og-raw.png", 1200, 630);
await shoot("x-banner.html", "/workspace/.grok/x-banner-raw.png", 1200, 264);
await shoot("favicon-preview.html", "/workspace/.grok/favicon-preview.png", 64, 64);
await browser.close();
