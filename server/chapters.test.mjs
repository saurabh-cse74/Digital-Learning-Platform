import test from "node:test";
import assert from "node:assert/strict";
import { libraries } from "./catalog.mjs";
import { entries, topicKey } from "./topics.mjs";
import { searchLibrary } from "./search.mjs";
import { visibleRecords } from "./visible.mjs";
test("All CBSE subjects have usable topic indexes", () => {
  for (const lib of libraries) {
    const ids = new Set();
    for (const subject of lib.subjects) {
      assert.ok(entries(subject).length);
      for (const x of entries(subject)) {
        assert(!ids.has(topicKey(x)));
        ids.add(topicKey(x));
        assert.ok(x.title.trim() && x.number > 0);
        if (x.kind !== "Study outline")
          assert.ok(x.source.startsWith("https://"));
      }
    }
  }
});
test("Chapter numbers, topics and progress are matched within each library", () => {
  const get = (grade, sub) =>
    entries(libraries[grade - 1].subjects.find((s) => s.name === sub));
  assert.equal(get(10, "Mathematics").length, 14);
  assert.equal(get(10, "Science").length, 13);
  const lib = libraries[9],
    x = get(10, "Mathematics")[3];
  assert.deepEqual(
    visibleRecords(lib, {
      saved: [],
      notes: [],
      done: [],
      reviewed: [topicKey(x), "missing#0.1"],
    }).reviewed,
    [topicKey(x)],
  );
  for (const [grade, subject, first] of [
    [7, "Mathematics", 9],
    [8, "Mathematics", 8],
    [7, "Social Science", 13],
    [8, "Social Science", 8],
    [9, "Social Science", 10],
  ])
    assert.equal(get(grade, subject).find((x) => x.id === "1.0").number, first);
  assert.equal(
    searchLibrary(lib, "Mathematics chapter 9").matches[0].topic,
    "Some Applications of Trigonometry",
  );
});
