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
  for (let g = 12; g >= 1; g--) {
    if (g !== 12)
      await p.getByLabel("Class", { exact: true }).selectOption(String(g));
    await p.locator(".hero").waitFor();
    await open();
    await btn("Start course").click();
    await btn("Next →").click();
    assert.equal(await p.locator(".expanded .num").innerText(), "02");
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth),
      390,
    );
    if (g === 10) {
      await p.getByLabel("Index subject").selectOption("Literature in English");
      await p.getByText("Act III", { exact: true }).waitFor();
      assert.equal(await p.getByText("Act I", { exact: true }).count(), 0);
    }
  }
  await p.getByLabel("Board", { exact: true }).selectOption("CBSE");
  await p.locator(".hero").waitFor();
  await open();
  await btn("Start course").click();
  await p.locator("summary").click();
  await p.getByText("It surrounds the ball.").waitFor();
  await btn("Practice quiz").click();
  await p.locator(".choice").first().waitFor();

  assert.deepEqual(errors, []);
  console.log(
    "All 24 mobile indexes, chapter lookup, notes, saved review state and board isolation passed",
  );
} finally {
  await b.close();
}

const { libraries } = await import("./server/catalog.mjs");
const { entries } = await import("./server/topics.mjs");
const { workedCheck } = await import("./src/practiceCards.js");
let checks = 0;
for (const lib of libraries)
  for (const x of lib.subjects.flatMap(entries)) {
    const example = workedCheck(lib, x);
    if (
      lib.board === "CBSE" &&
      ["Mathematics", "Biology"].includes(x.subject)
    ) {
      assert.ok(
        example?.length === 2 && example.every((v) => v.trim()),
        x.title,
      );
      checks++;
    } else assert.equal(example, undefined);
  }
assert.equal(checks, 193);
