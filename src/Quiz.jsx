import { noteQuiz } from "./noteQuiz.js";
import React, { useState, useEffect } from "react";
import { Download, ArrowRight, RotateCcw } from "lucide-react";
import { entries } from "../server/topics.mjs";
import { bank, rotate } from "./quizBank.js";
import { report } from "./quizReport.js";
import "./quiz.css";

export default function Quiz({ library, initial, openChapter }) {
  const [subject, select] = useState(
    initial?.subject || library.subjects[0].name,
  );
  const [entry, pick] = useState(initial?.entry);
  const chapters = entries(library.subjects.find((s) => s.name === subject));
  const chapter = chapters.find((x) => x.id === entry) || chapters[0];
  const key =
    "quiz-v1:" +
    JSON.stringify([library._id, subject, chapter.id, chapter.title]);
  useEffect(() => {
    sessionStorage.quizPage = JSON.stringify({
      id: library._id,
      subject,
      entry: chapter.id,
    });
  }, [key]);
  return (
    <div className="quiz">
      <div className="panel qpick">
        <label>
          Subject
          <select
            aria-label="Subject"
            value={subject}
            onChange={(e) => {
              select(e.target.value);
              pick(null);
            }}
          >
            {library.subjects.map((s) => (
              <option key={s.name}>{s.name}</option>
            ))}
          </select>
        </label>
        <label>
          Chapter
          <select
            aria-label="Chapter"
            value={chapter.id}
            onChange={(e) => pick(e.target.value)}
          >
            {chapters.map((x) => (
              <option key={x.id} value={x.id}>
                {x.book} · {x.number}. {x.title}
              </option>
            ))}
          </select>
        </label>
        <button
          className="back"
          onClick={() => openChapter(subject, chapter.id)}
        >
          View chapter
        </button>
      </div>
      <Modes key={key} store={key} grade={library.grade} x={chapter} />
    </div>
  );
}
function Modes({ grade, x, store }) {
  const [base] = useState(() => bank(grade, x));
  const [notes, save] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem(store + ":notes"));
    } catch {
      return null;
    }
  });
  const [message, setMessage] = useState("");
  function build(e) {
    e.preventDefault();
    const cards = noteQuiz(e.currentTarget.elements.source.value);
    if (!cards.length) {
      setMessage(
        "Please add more complete sentences with at least 50 different key words.",
      );
      return;
    }
    try {
      sessionStorage.setItem(store + ":notes", JSON.stringify(cards));
      sessionStorage.removeItem(store + ":recall");
      save(cards);
      setMessage("");
    } catch {
      setMessage(
        "This tab has run out of space. Close other quizzes or use a new tab.",
      );
    }
  }
  function reset() {
    if (!confirm("Remove the notes quiz and its score from this tab?")) return;
    sessionStorage.removeItem(store + ":notes");
    sessionStorage.removeItem(store + ":recall");
    save(null);
  }
  return (
    <>
      {!notes ? (
        <details className="panel qnotes">
          <summary>Create a 50-question quiz from your chapter notes</summary>
          <form onSubmit={build}>
            <p>
              Paste a passage with at least 50 different key words. Fill in
              missing words from the original sentences. Questions and answers
              stay in this tab. Avoid personal details.
            </p>
            <textarea
              aria-label="Chapter notes"
              name="source"
              maxLength={30000}
              required
            />
            <button className="primary">Create quiz</button>
            {message && <p role="alert">{message}</p>}
          </form>
        </details>
      ) : (
        <button className="back" onClick={reset}>
          Remove notes quiz and return to chapter practice
        </button>
      )}
      <Round
        key={notes ? "notes" : "chapter"}
        pool={notes || base}
        store={notes ? store + ":recall" : store}
        grade={grade}
        x={x}
        notes={!!notes}
      />
    </>
  );
}
function Round({ grade, x, store, pool, notes }) {
  const manual = !pool[0].options;
  const fresh = (previous) => ({
    order: rotate(
      pool.map((_, i) => i),
      0,
      previous,
    ),
    answers: [],
    at: 0,
  });
  const [round, set] = useState(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(store));
      if (saved?.order.length === pool.length && saved.at <= pool.length) {
        const last = saved.order[saved.at];
        saved.at = saved.answers.length;
        saved.order = rotate(saved.order, saved.at, last);
        return saved;
      }
    } catch {}
    return fresh();
  });
  const [draft, write] = useState(""),
    [reveal, show] = useState(false),
    [error, warn] = useState("");
  useEffect(() => {
    try {
      sessionStorage.setItem(store, JSON.stringify(round));
    } catch {
      warn("This tab cannot save progress.");
    }
  }, [round]);
  const { at, order, answers } = round;
  const item = pool[order[at]],
    selected = answers[at];
  const rows = answers.map((v, i) => ({ ...pool[order[i]], ...v }));
  const correct = rows.filter((v) => v.ok).length,
    missed = rows.length - correct,
    total = pool.length;
  const pct = rows.length ? Math.round((correct * 100) / rows.length) : 0;
  const title =
    (notes ? "Notes quiz · " : "") +
    "Class " +
    grade +
    " · " +
    x.subject +
    " · " +
    x.title;
  function answer(text, ok) {
    if (!selected)
      set({ ...round, answers: [...answers, { response: text, ok }] });
  }
  function move(next) {
    write("");
    show(false);
    set(next);
  }
  function download() {
    try {
      report(title, rows, total, manual, grade);
    } catch {
      warn(
        "PDF creation failed. Try again in a browser with downloads enabled.",
      );
    }
  }
  return (
    <div className="qgrid">
      <section className="panel revision qcard">
        <small>
          {manual
            ? "Textbook self-check"
            : notes
              ? "From your notes"
              : "Multiple choice"}{" "}
          · {x.book}
        </small>
        <h2>{x.title}</h2>
        {item ? (
          <>
            <progress
              aria-label="Quiz progress"
              value={rows.length}
              max={total}
            />
            <strong>
              Question {at + 1} of {total}
            </strong>
            <h3>{item.q}</h3>
            {manual ? (
              <>
                <p>
                  Use your textbook. Write an answer, then compare it with the
                  checklist and mark your work.
                </p>
                <textarea
                  aria-label="Your response"
                  placeholder="Write your answer…"
                  maxLength={350}
                  value={selected?.response ?? draft}
                  disabled={!!selected || reveal}
                  onChange={(e) => write(e.target.value)}
                />
                {!reveal && !selected ? (
                  <button
                    className="primary"
                    disabled={!draft.trim()}
                    onClick={() => show(true)}
                  >
                    Show checklist
                  </button>
                ) : (
                  <>
                    <p>{item.why}</p>
                    {!selected && (
                      <div className="actions">
                        <button onClick={() => answer(draft, true)}>
                          Meets the checklist
                        </button>
                        <button onClick={() => answer(draft, false)}>
                          Needs review
                        </button>
                      </div>
                    )}
                  </>
                )}
              </>
            ) : (
              <div className="choices">
                {item.options.map((v, i) => (
                  <button
                    key={v}
                    className={
                      "choice " +
                      (selected
                        ? v === item.answer
                          ? "right"
                          : v === selected.response
                            ? "wrong"
                            : ""
                        : "")
                    }
                    disabled={!!selected}
                    onClick={() => answer(v, v === item.answer)}
                  >
                    <b>{"ABCD"[i]}</b> {v}
                  </button>
                ))}
              </div>
            )}
            {selected && (
              <div
                className={"qfeedback " + (selected.ok ? "pass" : "")}
                role="status"
              >
                <strong>
                  {manual
                    ? selected.ok
                      ? "Self-marked correct"
                      : "Marked for review"
                    : selected.ok
                      ? "Correct!"
                      : "Incorrect · Correct answer is " + item.answer}
                </strong>
                {!manual && (
                  <p>
                    {item.why}{" "}
                    {selected.ok ? "" : "You chose " + selected.response + "."}
                  </p>
                )}
                <button
                  className="primary"
                  onClick={() => move({ ...round, at: at + 1 })}
                >
                  {at + 1 === total ? "View results" : "Next question"}{" "}
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <h3>
              Quiz complete · {correct} of {total} correct
            </h3>
            <button className="primary" onClick={download}>
              Download PDF
            </button>
          </>
        )}
      </section>
      <section className="panel qscore">
        <small>{manual ? "Self-marked results" : "Live score"}</small>
        <div
          className="qring"
          role="img"
          aria-label={
            correct +
            " correct, " +
            missed +
            " to review, " +
            (total - rows.length) +
            " unanswered"
          }
          style={{
            background:
              "conic-gradient(#168567 " +
              (correct * 100) / total +
              "%,#ed7954 0 " +
              (rows.length * 100) / total +
              "%,#eeedf7 0)",
          }}
        >
          <div>
            <b>{pct}%</b>accuracy
          </div>
        </div>
        {[
          [manual ? "Self-marked correct" : "Correct", correct],
          ["Needs review", missed],
          ["Unanswered", total - rows.length],
        ].map(([label, num], i) => (
          <div className="qkey" key={label}>
            <i style={{ background: ["#168567", "#ed7954", "#eeedf7"][i] }} />
            {label}
            <b>{num}</b>
          </div>
        ))}
        <p>
          {rows.length} of {total} answered
        </p>
        <button className="primary" disabled={!rows.length} onClick={download}>
          <Download size={16} /> Download PDF
        </button>
        <button
          className="back"
          onClick={() => {
            if (
              !rows.length ||
              confirm("Reset this quiz and start a new shuffled round?")
            )
              move(fresh(order[at] ?? order.at(-1)));
          }}
        >
          <RotateCcw size={14} /> Restart quiz
        </button>
        {error && <p role="alert">{error}</p>}
      </section>
      {!!rows.length && (
        <details className="panel qreview">
          <summary>Review answers ({rows.length})</summary>
          {rows.map((r, i) => (
            <div key={i}>
              <h4>
                {i + 1}. {r.q}
              </h4>
              <p>
                {r.ok ? "Correct" : "Needs review"} · Your response was{" "}
                {r.response}
              </p>
              <p>
                {r.answer && "Answer · " + r.answer + " · "}
                {r.why}
              </p>
            </div>
          ))}
        </details>
      )}
    </div>
  );
}
