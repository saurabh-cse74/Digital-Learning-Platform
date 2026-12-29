import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 990 } });
  p.on("pageerror", (e) => console.error(e));
  p.setDefaultTimeout(3500);
  await p.goto(process.env.APP_URL);
  const btn = (name) => p.getByRole("button", { name, exact: true }).first();
  const shot = async (path) => {
    if (!process.env.SCREENSHOTS) return;
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path });
  };
  await p.waitForSelector(".hero");
  await shot("/tmp/desktop.png");
  await btn("Bookmark Mathematics").first().click();
  await p.waitForSelector(".on");
  await p.locator(".card img").first().click();
  await btn("5").click();
  await p.getByText("✓ Completed").waitFor();
  await btn("Notes").click();
  await p.locator("textarea").fill("Mathematics test note");
  await btn("Save note").click();
  await p.getByText("Mathematics test note").waitFor();
  await p.reload();
  await btn("My notes").click();
  await p.getByText("Mathematics test note").waitFor();
  await btn("AI assistant AI").click();
  await btn("Counting on").click();
  await p.getByText("Library search", { exact: true }).waitFor();
  await btn("Mathematics · Counting on").click();
  await p.getByRole("heading", { name: "Counting on", exact: true }).waitFor();
  await btn("Revision").click();
  await btn("Start practice").click();
  await p.locator(".revision .choice").first().waitFor();
  await p.getByLabel("Class", { exact: true }).selectOption("2");
  await p.waitForSelector(".hero");
  await btn("My notes").click();
  assert.equal(await p.getByText("Mathematics test note").count(), 0);
  await p.getByLabel("Class", { exact: true }).selectOption("3");
  await p.waitForSelector(".hero");
  await p.setViewportSize({ width: 390, height: 844 });
  await shot("/tmp/mobile.png");
  await btn("Explore library").click();
  assert.equal(
    await p.evaluate(() => document.documentElement.scrollWidth),
    390,
  );
  console.log("Browser tests passed");
} finally {
  await browser.close();
}
