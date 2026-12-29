import { entries } from "./topics.mjs";

import { visibleRecords } from "./visible.mjs";
import { searchLibrary } from "./search.mjs";
import express from "express";
import { rateLimit } from "express-rate-limit";
import mongoose from "mongoose";
import { randomBytes } from "node:crypto";
import { libraries } from "./catalog.mjs";

const app = express(),
  key = process.env.OPENAI_API_KEY;
const Library = mongoose.model(
  "Library",
  new mongoose.Schema({
    _id: String,
    board: String,
    grade: Number,
    subjects: Array,
    revision: String,
  }),
);
const Shelf = mongoose.model(
  "Shelf",
  new mongoose.Schema({
    _id: String,
    saved: [String],
    done: [String],
    reviewed: [String],
    notes: [{ subject: String, body: String }],
  }),
);

const stored = Boolean(process.env.MONGODB_URI);
const snapshots = new Map();
let connection;
async function database() {
  if (!connection)
    connection = mongoose
      .connect(process.env.MONGODB_URI, {
        maxPoolSize: 5,
        serverSelectionTimeoutMS: 7000,
      })
      .then(async (db) => {
        // Only retire generated course snapshots. Student shelves are separate.
        await Library.updateMany(
          {
            _id: {
              $in: [
                "CBSE-11",
                "CBSE-12",
                ...Array.from({ length: 12 }, (_, i) => "CISCE-" + (i + 1)),
              ],
            },
            subjects: { $exists: true },
          },
          { $unset: { subjects: 1 } },
        );
        return db;
      })
      .catch((err) => {
        connection = null;
        throw err;
      });
  return connection;
}

app.disable("x-powered-by");
app.use(
  "/api",
  express.json({ limit: "16kb" }),
  rateLimit({ windowMs: 60000, limit: 120 }),
  (req, res, next) => {
    res.set("Cache-Control", "no-store");
    if (
      req.method !== "GET" &&
      (!req.is("application/json") ||
        req.get("Sec-Fetch-Site") === "cross-site")
    )
      return res.sendStatus(403);
    let id = req.headers.cookie?.match(
      /(?:^|; *)learner=([a-f0-9]{64})(?:;|$)/,
    )?.[1];
    if (!id) {
      id = randomBytes(32).toString("hex");
      res.cookie("learner", id, {
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
        maxAge: 31536000000,
      });
    }
    req.learner = id;
    next();
  },
);
app.use("/api/:id", async (req, res, next) => {
  let lib = libraries.find((l) => l._id === req.params.id);
  if (stored && lib) {
    await database();
    // Keep each release's curriculum separate from learner-owned shelves.
    // Publish one snapshot per class on first access, even for pre-existing libraries.
    if (!snapshots.has(lib._id)) {
      const pending = Library.updateOne(
        { _id: lib._id },
        {
          $set: {
            grade: lib.grade,
            board: lib.board,
            subjects: lib.subjects,
            revision: process.env.RAILWAY_GIT_COMMIT_SHA || "course-2026-27",
          },
        },
        { upsert: true },
      )
        .exec()
        .catch((error) => {
          snapshots.delete(lib._id);
          throw error;
        });
      snapshots.set(lib._id, pending);
    }
    await snapshots.get(lib._id);
  }
  if (!lib) return res.sendStatus(404);
  req.lib = lib;
  req.shelf = req.learner + "-" + lib._id;
  next();
});
const view = ({ saved = [], done = [], notes = [], reviewed = [] } = {}) => ({
  saved,
  reviewed,
  done,
  notes,
});
app.get("/api/:id", async (req, res) =>
  res.json({
    ...req.lib,
    ai: !!key,
    stored,
    ...visibleRecords(
      req.lib,
      view(stored ? (await Shelf.findById(req.shelf).lean()) || {} : {}),
    ),
  }),
);
app.post("/api/:id/save", async (req, res) => {
  if (!stored) return res.sendStatus(503);
  const { type, subject, value, lesson, body } = req.body || {};
  const s = req.lib.subjects.find((x) => x.name === subject);
  if (!s) return res.sendStatus(400);
  let op;
  if (
    type === "note" &&
    typeof body === "string" &&
    body.trim() &&
    body.length <= 2500
  ) {
    op = {
      $push: {
        notes: { $each: [{ subject, body: body.trim() }], $position: 0 },
      },
    };
  } else if (type === "delete" && mongoose.isObjectIdOrHexString(value)) {
    op = { $pull: { notes: { _id: value, subject } } };
  } else if (
    typeof value === "boolean" &&
    (type === "saved" ||
      (type === "reviewed" && entries(s).some((t) => t.id === lesson)) ||
      (type === "done" && Number.isInteger(lesson) && s.lessons[lesson]))
  ) {
    op = {
      [value ? "$addToSet" : "$pull"]: {
        [type]: type === "saved" ? subject : subject + "#" + lesson,
      },
    };
  } else return res.sendStatus(400);
  const shelf = await Shelf.findByIdAndUpdate(req.shelf, op, {
    upsert: true,
    returnDocument: "after",
  });
  res.json(visibleRecords(req.lib, view(shelf)));
});
app.post(
  "/api/:id/ask",
  rateLimit({ windowMs: 60000, limit: 12 }),
  async (req, res) => {
    const q = req.body?.question;
    if (typeof q !== "string" || !q.trim() || q.length > 800)
      return res.sendStatus(400);
    const lib = req.lib;
    let { reply, results, matches } = searchLibrary(lib, q);
    let mode = "Library search";
    if (key) {
      try {
        const response = await fetch("https://api.openai.com/v1/responses", {
          method: "POST",
          signal: AbortSignal.timeout(25000),
          headers: {
            Authorization: "Bearer " + key,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
            store: false,
            max_output_tokens: 700,
            instructions:
              "You are an age-appropriate tutor for " +
              lib._id +
              ". Only help with school study. Answer in the language of the question in plain text. Give a worked example and a short practice question. Do not request personal details. Do not claim official syllabus coverage. Related library excerpts: " +
              JSON.stringify(results),
            input: q,
          }),
        });
        if (!response.ok) throw Error();
        const answer = (await response.json()).output
          .flatMap((o) => o.content || [])
          .filter((c) => c.type === "output_text")
          .map((c) => c.text)
          .join("\n");
        if (!answer) throw Error();
        reply = answer;
        mode = "AI tutor";
      } catch {
        mode = "AI unavailable · Library search";
      }
    }
    res.json({
      mode,
      reply,
      matches,
    });
  },
);
app.use((err, req, res, next) =>
  res.status(err.status || 500).json({ error: "Request failed" }),
);

export default app;
