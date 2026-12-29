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
  p.setDefaultTimeout(20000);
  await p.goto(process.env.APP_URL);
  await p.locator(".hero").waitFor();
  assert.equal(await p.getByLabel("Board", { exact: true }).count(), 0);
  assert.equal(
    await p.getByLabel("Class", { exact: true }).locator("option").count(),
    10,
  );
  const btn = (name) => p.getByRole("button", { name, exact: true }).first();
  const open = async () => {
    await btn("Menu").click();
    await btn("Chapter index").click();
    await p.locator(".chapter").first().waitFor();
  };
  for (let g = 1; g <= 10; g++) {
    await p.getByLabel("Class", { exact: true }).selectOption(String(g));
    await p.locator(".hero").waitFor();
    await open();
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth),
      390,
    );
  }
  await p.getByLabel("Find in subject").fill("Quadratic Equations");
  await p.locator(".chapter").first().click();
  await p.locator("summary").click();
  await p.getByText(/discriminant/).waitFor();
  await btn("Mark reviewed").click();
  await btn("Reviewed").waitFor();
  await btn("Add note").click();
  assert.match(await p.locator("textarea").inputValue(), /Quadratic Equations/);
  await btn("Save note").click();
  await p.reload();
  await open();
  await p.getByText("1 / 14", { exact: true }).waitFor();
  for (const [old, expected] of [
    ["CBSE-11", "10"],
    ["CBSE-12", "10"],
    ["CISCE-6", "6"],
    ["CISCE-12", "10"],
    ["broken", "1"],
  ]) {
    await p.evaluate((s) => (localStorage.library = s), old);
    await p.reload();
    await p.locator(".hero").waitFor();
    assert.equal(
      await p.getByLabel("Class", { exact: true }).inputValue(),
      expected,
    );
    assert.equal(
      await p.evaluate(() => localStorage.library),
      "CBSE-" + expected,
    );
  }
  assert.deepEqual(errors, []);
  console.log(
    "All ten CBSE mobile libraries, review, notes and selection migration passed",
  );
} finally {
  await b.close();
}
