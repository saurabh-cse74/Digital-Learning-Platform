import test from "node:test";
import assert from "node:assert/strict";
import { libraries } from "./catalog.mjs";
import data from "./chapters.json" with { type: "json" };
import links from "./cbse.json" with { type: "json" };
import { entries } from "./topics.mjs";
import { visibleRecords } from "./visible.mjs";
test("Only the ten supported CBSE libraries and their subjects are packaged", () => {
  const grades = Array.from({ length: 10 }, (_, i) => String(i + 1));
  assert.deepEqual(Object.keys(data), grades);
  assert.deepEqual(Object.keys(links), ["9", "10"]);
  assert.deepEqual(
    libraries.map((l) => l._id),
    grades.map((n) => "CBSE-" + n),
  );
  for (const lib of libraries) {
    assert.equal(lib.board, "CBSE");
    assert.deepEqual(
      lib.subjects.map((s) => s.name).sort(),
      Object.keys(data[lib.grade]).sort(),
    );
    for (const s of lib.subjects) {
      assert.ok(s.lessons.length);
      for (const l of s.lessons)
        assert.ok(l.text && l.q && l.options[l.answer]);
    }
  }
  assert.equal(
    libraries.flatMap((l) => l.subjects).flatMap(entries).length,
    2013,
  );
});
test("Unknown subjects remain hidden without mutating student records", () => {
  const shelf = {
    saved: ["Old", "Mathematics"],
    done: ["Old#0"],
    notes: [{ subject: "Old" }],
  };
  const old = structuredClone(shelf);
  assert.deepEqual(visibleRecords(libraries[0], shelf), {
    saved: ["Mathematics"],
    done: [],
    notes: [],
    reviewed: [],
  });
  assert.deepEqual(shelf, old);
});
