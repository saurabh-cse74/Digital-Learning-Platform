import test from "node:test";
import assert from "node:assert/strict";
test(
  "Live API isolates class, board and learner",
  { skip: !process.env.TEST_API },
  async () => {
    const url = process.env.TEST_API + "/";
    const base = url + "CBSE-11";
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
    for (const board of ["CBSE", "CISCE"])
      for (let i = 1; i <= 12; i++)
        assert.equal((await get("/" + board + "-" + i)).grade, i);
    const note = await (
      await post({ type: "note", subject: "Mathematics", body: "Testing" })
    ).json();
    assert.equal(note.notes.length, 1);
    assert.equal((await get("/CBSE-11")).notes[0].body, "Testing");
    assert.equal((await get("/CBSE-12")).notes.length, 0);
    assert.equal((await get("/CISCE-11")).notes.length, 0);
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
    assert.equal((await get("/CBSE-11")).notes.length, 0);
  },
);
