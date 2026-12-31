import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
try {
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
  assert.equal(await page.title(), "Out-of-Sample Retention Calculator | Eleanor Ridge");
  assert.equal(await page.locator("#result").innerText(), "46.67%");
  assert.equal(await page.locator("#decay-label").innerText(), "Performance decay: -53.33%");

  await page.locator("#b").fill("36");
  assert.equal(await page.locator("#result").innerText(), "120.00%");
  assert.equal(await page.locator("#decay-label").innerText(), "Performance change: 20.00%");

  await page.locator("#a").fill("0");
  assert.equal(await page.locator("#result").innerText(), "Check inputs");
  await page.locator("#a").fill("30");
  await page.locator("#b").fill("-1");
  assert.equal(await page.locator("#result").innerText(), "Check inputs");

  await page.locator("#b").fill("0");
  assert.equal(await page.locator("#result").innerText(), "0.00%");
  await page.setViewportSize({ width: 390, height: 844 });
  assert.ok(await page.locator("#result").isVisible());
  console.log("Retention calculator smoke test passed: retention, positive change, invalid inputs, zero out-of-sample result, and mobile visibility.");
} finally {
  await browser.close();
}
