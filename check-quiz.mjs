import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { libraries } from "./server/catalog.mjs";
import { entries } from "./server/topics.mjs";
import { bank, rotate } from "./src/quizBank.js";
import { noteQuiz } from "./src/noteQuiz.js";
let auto = 0,
  manual = 0;
for (let l of libraries)
  for (let s of l.subjects)
    for (let x of entries(s)) {
      const b = bank(l.grade, x);
      if (b[0].options) auto++;
      else manual++;
      assert.equal(new Set(b.map((x) => x.q)).size, 50);
      for (const v of b) {
        assert(v.q && v.why);
        if (v.options)
          assert(v.options.includes(v.answer) && new Set(v.options).size === 4);
      }
    }
console.log({ auto, manual });
assert.deepEqual(rotate([2, 1, 3], 1, 1), [2, 3, 1]);
const notes = libraries
  .flatMap((l) => l.subjects.slice(0, 3).map((s) => s.lessons[0].text))
  .join("\n");
assert.equal(noteQuiz(notes).length, 50);
assert.equal(noteQuiz("short").length, 0);
const b = await chromium.launch({
  executablePath: process.env.CHROME,
  args: ["--no-sandbox"],
});
try {
  const p = await b.newPage();
  p.on("pageerror", (e) => console.error(e));
  p.setDefaultTimeout(8000);
  const btn = (name) => p.getByRole("button", { name, exact: true }).first();
  const question = () => p.locator(".qcard h3").innerText();
  await p.goto(process.env.APP_URL);
  await btn("Chapter quizzes").click();
  await p.getByLabel("Class", { exact: true }).selectOption("10");
  await p.locator(".qcard h2").getByText("Real Numbers").waitFor();
  const first = await question();
  await p.reload();
  assert.notEqual(await question(), first);
  const seen = new Set();
  for (let i = 0; i < 50; i++) {
    const q = await question();
    assert(!seen.has(q));
    seen.add(q);
    const ans = bank(10, entries(libraries[9].subjects[0])[0]).find(
      (x) => x.q === q,
    ).answer;
    const opt = p.locator(".choices button");
    const idx = (await opt.allTextContents()).findIndex(
      (t) => t.slice(1).trim() === ans,
    );
    assert(idx >= 0);
    await opt.nth(i % 2 ? idx : (idx + 1) % 4).click();
    await p.locator(".qfeedback").waitFor();
    if (i === 0) await p.reload();
    else await btn(i === 49 ? "View results" : "Next question").click();
  }
  await p.getByText(/25 of 50 correct/).waitFor();
  const downloading = p.waitForEvent("download");
  await btn("Download PDF").click();
  const doc = await downloading;
  if (process.env.REPORT) await doc.saveAs(process.env.REPORT);
  await p.setViewportSize({ width: 390, height: 844 });
  await p
    .getByLabel("Subject", { exact: true })
    .selectOption("English - Language and Literature");
  await p.getByLabel("Chapter", { exact: true }).selectOption("0.1");
  await p.getByLabel("Your response").fill("test response");
  await btn("Show checklist").click();
  await btn("Needs review").click();
  await btn("Next question").click();
  assert.equal(
    await p.evaluate(() => document.documentElement.scrollWidth),
    390,
  );
  await p.locator(".qnotes summary").click();
  await p.getByLabel("Chapter notes").fill(notes);
  await btn("Create quiz").click();
  await p.locator(".choices button").first().click();
  await p.locator(".qfeedback").waitFor();
  await btn("View chapter").click();
  await btn("Start quiz · 50 questions").click();
  await p.locator(".choices button").first().waitFor();
  console.log(
    "Full round, score, PDF, mobile, self-marking, notes and chapter link passed",
  );
} finally {
  await b.close();
}
