import test from "node:test";
import assert from "node:assert/strict";
import { libraries } from "./catalog.mjs";
test("Separate board and grade catalogs", () => {
  assert.equal(new Set(libraries.map((l) => l._id)).size, 24);
  for (let g = 1; g <= 12; g++) {
    const [a, b] = libraries.filter((l) => l.grade === g);
    assert.equal(a.board, "CBSE");
    assert.equal(b.board, "CISCE");
    assert.notDeepEqual(
      a.subjects.map((s) => s.name),
      b.subjects.map((s) => s.name),
    );
    assert.notEqual(
      a.subjects[0].lessons[0].text,
      b.subjects[0].lessons[0].text,
    );
  }
});
test("Unique subjects, usable questions and resource links", () => {
  for (const { subjects, grade } of libraries) {
    assert.equal(new Set(subjects.map((s) => s.name)).size, subjects.length);
    if (grade > 10) {
      assert.deepEqual(
        [...new Set(subjects.map((s) => s.group))],
        ["Mathematics", "Biology", "Humanities"],
      );
      for (const name of [
        "Mathematics",
        "Biology",
        "History",
        "Geography",
        "Political Science",
        "Economics",
        "Psychology",
        "Sociology",
      ])
        assert.ok(subjects.some((s) => s.name === name));
      for (const name of ["Physics", "Chemistry", "Accountancy", "Commerce"])
        assert.ok(!subjects.some((s) => s.name === name));
    }
    for (const s of subjects) {
      assert.ok(s.lessons.length);
      assert.equal(new URL(s.resource).protocol, "https:");
      for (const l of s.lessons) {
        assert.ok(l.text && l.name && l.q && l.options[l.answer]);
        assert.ok(l.options.length > 1);
      }
    }
  }
});
import { visibleRecords } from "./visible.mjs";
test("Older shelves keep hidden records unchanged", () => {
  const shelf = {
    notes: [{ subject: "Physics" }, { subject: "Biology" }],
    saved: ["Physics", "History"],
    done: ["Physics#0", "History#0"],
  };
  const before = structuredClone(shelf);
  const lib = libraries.find((l) => l._id === "CISCE-12");
  assert.deepEqual(visibleRecords(lib, shelf), {
    reviewed: [],
    notes: [{ subject: "Biology" }],
    saved: ["History"],
    done: ["History#0"],
  });
  assert.deepEqual(shelf, before);
});
