import test from "node:test";
import assert from "node:assert/strict";
import { libraries } from "./catalog.mjs";
import { entries, topicKey } from "./topics.mjs";
import { searchLibrary } from "./search.mjs";
import { visibleRecords } from "./visible.mjs";
test("All CBSE subjects have labeled indexes, no CISCE library is mislabelled", () => {
  for (const lib of libraries) {
    const ids = new Set();
    for (const subject of lib.subjects) {
      if (lib.board !== "CBSE") {
        assert.equal(entries(subject).length, 0);
        continue;
      }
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
  assert.equal(get(12, "Mathematics")[6].number, 7);
  assert.equal(get(11, "Biology").length, 19);
  assert.equal(get(12, "Biology").length, 13);
  assert.equal(get(7, "Mathematics").length, 15);
  assert.equal(get(10, "Science").length, 13);
  const m = searchLibrary(libraries[11], "Differential Equations").matches[0];
  assert.equal(m.subject, "Mathematics");
  assert.equal(m.entry, "1.2");
  const x = get(12, "Mathematics")[8];
  assert.deepEqual(
    visibleRecords(libraries[11], {
      saved: [],
      notes: [],
      done: [],
      reviewed: [topicKey(x), "missing#0.1"],
    }).reviewed,
    [topicKey(x)],
  );
});
test("Search recognises single digit chapter numbers across book parts", () => {
  const match = searchLibrary(libraries[11], "Mathematics chapter 9")
    .matches[0];
  assert.equal(match.topic, "Differential Equations");
});
