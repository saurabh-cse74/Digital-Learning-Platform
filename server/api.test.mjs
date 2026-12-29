import test from "node:test";
import assert from "node:assert/strict";
test(
  "Live API isolates CBSE classes and learners",
  { skip: !process.env.TEST_API },
  async () => {
    const url = process.env.TEST_API + "/";
    const base = url + "CBSE-10";
    const r = await fetch(base);
    const cookie = r.headers.get("set-cookie").split(";")[0];
    const post = async (body) =>
      fetch(base + "/save", {
        method: "POST",
        headers: { cookie, "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    const get = async (path) =>
      (await fetch(url + path.slice(1), { headers: { cookie } })).json();
    for (let i = 1; i <= 10; i++)
      assert.equal((await get("/CBSE-" + i)).grade, i);
    const note = await (
      await post({ type: "note", subject: "Mathematics", body: "Testing" })
    ).json();
    assert.equal(note.notes.length, 1);
    assert.equal((await get("/CBSE-10")).notes[0].body, "Testing");
    assert.equal((await get("/CBSE-9")).notes.length, 0);

    assert.equal((await (await fetch(base)).json()).notes.length, 0);
    assert.equal(
      (await post({ type: "note", subject: "Unknown", body: "Testing" }))
        .status,
      400,
    );
    assert.equal(
      (
        await post({
          type: "done",
          subject: "Mathematics",
          lesson: 500,
          value: true,
        })
      ).status,
      400,
    );
    await post({
      type: "delete",
      subject: "Mathematics",
      value: note.notes[0]._id,
    });
    assert.equal((await get("/CBSE-10")).notes.length, 0);
  },
);
test("Retired classes and boards cannot be loaded, saved or searched", async (t) => {
  const { default: app } = await import("./index.mjs");
  const server = app.listen(0, "127.0.0.1");
  t.after(() => server.close());
  await new Promise((r) => server.once("listening", r));
  const base = "http://127.0.0.1:" + server.address().port + "/api/";
  for (const id of [
    "CBSE-11",
    "CBSE-12",
    "CISCE-1",
    "CISCE-10",
    "ICSE-9",
    "ISC-12",
    "CBSE-0",
  ]) {
    for (const route of ["", "/save", "/ask"]) {
      const r = await fetch(
        base + id + route,
        route
          ? {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: "{}",
            }
          : {},
      );
      assert.equal(r.status, 404);
    }
  }
});
