import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: process.env.CHROME,
  args: ["--no-sandbox"],
});
try {
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(5000);
  await p.goto(process.env.APP_URL);
  const btn = (name) => p.getByRole("button", { name, exact: true }).first();
  const open = async () => {
    await btn("Menu").click();
    await btn("Chapter index").click();
    await p.locator(".chapter").first().waitFor();
  };
  for (let g = 1; g <= 12; g++) {
    await p.getByLabel("Class", { exact: true }).selectOption(String(g));
    await p.locator(".hero").waitFor();
    await open();
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth),
      390,
    );
  }
  await p.getByLabel("Find in subject").fill("Differential Equations");
  await p.locator(".chapter").first().click();
  await btn("Mark reviewed").click();
  await btn("Reviewed").waitFor();
  assert.match(
    await p.getByText("Search Google").getAttribute("href"),
    /google.com/,
  );
  await btn("Add note").click();
  assert.match(
    await p.locator("textarea").inputValue(),
    /Differential Equations/,
  );
  await btn("Save note").click();
  await p.reload();
  await open();
  await p.getByText("1 / 13", { exact: true }).waitFor();
  await p.getByLabel("Index subject").selectOption("History");
  assert.equal(await p.locator(".tocbook").count(), 3);
  await p.getByLabel("Board", { exact: true }).selectOption("CISCE");
  await p.locator(".hero").waitFor();
  await btn("Menu").click();
  assert.equal(await btn("Chapter index").count(), 0);
  assert.deepEqual(errors, []);
  console.log(
    "All 12 mobile indexes, chapter lookup, notes, saved review state and board isolation passed",
  );
} finally {
  await b.close();
}
