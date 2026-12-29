import { entries } from "./topics.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { libraries } from "./catalog.mjs";
import { searchLibrary } from "./search.mjs";
test("Search resolves the matching lesson in the selected library", () => {
  for (const lib of libraries) {
    const { matches } = searchLibrary(lib, "Mathematics");
    assert.ok(matches.length);
    for (const { subject, index, topic, entry } of matches)
      assert.equal(
        entry
          ? entries(lib.subjects.find((s) => s.name === subject)).find(
              (x) => x.id === entry,
            ).title
          : lib.subjects.find((s) => s.name === subject).lessons[index].name,
        topic,
      );
  }
  const lib = libraries.find((l) => l._id === "CBSE-10");
  const { matches } = searchLibrary(lib, "Quadratic equations");
  assert.equal(matches[0].subject, "Mathematics");
  assert.ok(
    matches.some((x) => x.index === 0 && x.topic === "Quadratic equations"),
  );
});
