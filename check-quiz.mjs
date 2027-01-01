import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { libraries } from "./server/catalog.mjs";
import { entries } from "./server/topics.mjs";
import { bank, mixedQuestions, isCorrect } from "./src/quizBank.js";
import { noteQuiz } from "./src/noteQuiz.js";
let auto = 0,
  studySkills = 0;
for (let l of libraries)
  for (let s of l.subjects)
    for (let x of entries(s)) {
      const b = bank(l.grade, x);
      if (!b[0].strategy) auto++;
      else studySkills++;
      assert.equal(new Set(b.map((x) => x.q)).size, 50);
      validate(b);
    }
function validate(cards) {
  assert.equal(cards.filter((v) => v.answers.length === 2).length, 20);
  for (const v of cards) {
    assert(v.q && v.why);
    assert.equal(v.options.length, 4);
    assert.equal(new Set(v.options).size, 4);
    assert([1, 2].includes(v.answers.length));
    assert(v.answers.every((a) => v.options.includes(a)));
    assert(isCorrect(v, [...v.answers].reverse()));
    assert(!isCorrect(v, v.answers.slice(1)));
    assert(!isCorrect(v, v.options));
  }
}
console.log({ auto, studySkills });
const notes = libraries
  .flatMap((l) => l.subjects.slice(0, 3).map((s) => s.lessons[0].text))
  .join("\n");
validate(mixedQuestions(noteQuiz(notes)));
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
  const map = p.locator(".qnumbers button");
  const green = p.locator(".qnumbers .attempted");
  const red = p.locator(".qnumbers .unattempted");
  assert.equal(await red.count(), 50);
  assert(await btn("Previous").isDisabled());
  const firstAfter = await question();
  await btn("Next").click();
  await btn("Previous").click();
  assert.equal(await question(), firstAfter);
  await map.nth(49).click();
  await btn("View results").click();
  await btn("Return to unfinished questions").click();
  assert.equal(await question(), firstAfter);
  let testedPartial = false;
  const seen = new Set();
  const key = bank(10, entries(libraries[9].subjects[0])[0]);
  for (let i = 0; i < 50; i++) {
    const q = await question();
    assert(!seen.has(q));
    seen.add(q);
    const { answers } = key.find((x) => x.q === q);
    const opt = p.locator(".choices label");
    const labels = (await opt.allTextContents()).map((t) => t.slice(1).trim());
    assert.equal(labels.length, 4);
    const indexes = answers.map((a) => labels.indexOf(a));
    assert(indexes.every((n) => n >= 0));
    const wrong = labels.flatMap((t, j) => (answers.includes(t) ? [] : [j]));
    const choice = i % 2 ? indexes : wrong.slice(0, answers.length);
    const checked = p.locator(".choices input:checked");
    assert(await btn("Check answer").isDisabled());
    if (answers.length === 2) {
      assert.equal(await p.getByRole("checkbox").count(), 4);
      await opt.nth(0).click();
      assert(await btn("Check answer").isDisabled());
      if (!testedPartial) {
        testedPartial = true;
        await p.reload();
        assert.equal(await question(), q);
        assert.equal(await checked.count(), 1);
        await map.nth(i === 49 ? 0 : i + 1).click();
        await map.nth(i).click();
        assert.equal(await checked.count(), 1);
        assert(await btn("Check answer").isDisabled());
      }
      await opt.nth(0).click();
      assert.equal(await green.count(), i);
    } else {
      assert.equal(await p.getByRole("radio").count(), 4);
      await opt.nth((choice[0] + 1) % 4).click();
    }
    for (const j of choice) await opt.nth(j).click();
    assert.equal(await checked.count(), answers.length);
    for (const j of choice)
      assert(await opt.nth(j).locator("input").isChecked());
    if (answers.length === 2)
      assert.equal(await p.locator(".choices input:disabled").count(), 2);
    await btn("Check answer").click();
    await p.locator(".qfeedback").waitFor();
    assert.equal(await green.count(), i + 1);
    assert.equal(await red.count(), 49 - i);
    if (i === 0) {
      await p.reload();
      await btn("Previous").click();
      assert.equal(await question(), q);
      assert.equal(await p.locator(".choices input:disabled").count(), 4);
    }
    await btn(i === 49 ? "View results" : "Next").click();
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
  assert.equal(await red.count(), 50);
  await map.nth(8).click();
  await p.locator(".choices label").first().click();
  if (await p.getByRole("checkbox").count())
    await p.locator(".choices label").nth(1).click();
  await btn("Previous").click();
  assert.equal(await green.count(), 1);
  assert.equal(await map.nth(8).getAttribute("class"), "attempted");
  assert.match(await p.locator(".qreview").textContent(), /9\. /);
  assert.equal(
    await p.evaluate(() => document.documentElement.scrollWidth),
    390,
  );
  await p.locator(".qnotes summary").click();
  await p.getByLabel("Chapter notes").fill(notes);
  await btn("Create quiz").click();
  await p.locator(".choices label").first().click();
  if (await p.getByRole("checkbox").count())
    await p.locator(".choices label").nth(1).click();
  if (await btn("Check answer").count()) await btn("Check answer").click();
  await p.locator(".qfeedback").waitFor();
  await btn("View chapter").click();
  await btn("Start quiz · 50 questions").click();
  await p.locator(".choices label").first().waitFor();
  console.log(
    "Full round, score, PDF, mobile, MCQ, MSQ, navigation, notes and chapter link passed",
  );
} finally {
  await b.close();
}
