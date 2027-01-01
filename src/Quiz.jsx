import { noteQuiz } from "./noteQuiz.js";
import React, { useState, useEffect } from "react";
import {
  Download,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Check,
  X,
} from "lucide-react";
import { entries } from "../server/topics.mjs";
import { bank, shuffle, mixedQuestions, isCorrect } from "./quizBank.js";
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
  const recall = React.useMemo(
    () => (notes ? mixedQuestions(notes) : null),
    [notes],
  );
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
      sessionStorage.removeItem(store + ":recall:mixed-v1");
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
    sessionStorage.removeItem(store + ":recall:mixed-v1");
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
        pool={recall || base}
        store={notes ? store + ":recall" : store}
        grade={grade}
        x={x}
        notes={!!notes}
      />
    </>
  );
}
function complete(entry) {
  return entry && entry.picks.length === entry.card.answers.length;
}
function Round({ grade, x, store, pool, notes }) {
  // Keep user-created note sets compatible with the earlier recall format.
  const sessionKey = store + ":mixed-v1";
  const total = pool.length;
  const fresh = (previous) => {
    const order = shuffle(pool.map((_, i) => i));
    if (order[0] === previous) [order[0], order[1]] = [order[1], order[0]];
    return { at: 0, order, entries: {}, visited: [0] };
  };
  const [round, set] = useState(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(sessionKey));
      if (saved?.order.length === total && saved.at < total) {
        const { at, order, entries, visited } = saved;
        // Refresh only replaces the current unanswered card. Numbered attempts never move.
        const remaining = order
          .map((_, i) => i)
          .filter((i) => i !== at && !entries[i]);
        const unseen = remaining.filter((i) => !visited.includes(i));
        const [replacement] = shuffle(unseen.length ? unseen : remaining);
        if (entries[at]) {
          if (complete(entries[at]) || entries[at].locked) {
            entries[at].locked = true;
            const unfinished = order.findIndex((_, i) => !entries[i]?.locked);
            saved.at =
              remaining.find((i) => i > at) ??
              remaining[0] ??
              (unfinished < 0 ? total : unfinished);
          }
        } else if (replacement !== undefined) {
          [order[at], order[replacement]] = [order[replacement], order[at]];
        }
        if (!visited.includes(saved.at)) visited.push(saved.at);
        return saved;
      }
      if (saved?.order.length === total && saved.at === total) return saved;
    } catch {}
    return fresh();
  });
  const [error, warn] = useState("");
  useEffect(() => {
    try {
      sessionStorage.setItem(sessionKey, JSON.stringify(round));
    } catch {
      warn("This tab cannot save progress.");
    }
  }, [round, sessionKey]);
  const { at, order, entries } = round;
  const selected = entries[at],
    item = selected?.card || pool[order[at]];
  const multi = item?.answers.length > 1;
  const picks = selected?.picks || [];
  const locked = selected?.locked;
  const rows = order.flatMap((_, i) => {
    const attempt = entries[i];
    if (!attempt?.locked) return [];
    const { card, picks } = attempt;
    return [
      {
        number: i + 1,
        q: card.q,
        why: card.strategy ? "" : card.why,
        answer: card.answers.join(" • "),
        response: picks.join(" • "),
        ok: isCorrect(card, picks),
      },
    ];
  });
  const attempted = Object.keys(entries).length;
  const correct = rows.filter((v) => v.ok).length,
    missed = rows.length - correct;
  const pct = rows.length ? Math.round((correct * 100) / rows.length) : 0;
  const title =
    (notes ? "Notes quiz · " : pool[0].strategy ? "Study skills · " : "") +
    "Class " +
    grade +
    " · " +
    x.subject +
    " · " +
    x.title;
  function choose(v) {
    if (locked || (multi && complete(selected) && !picks.includes(v))) return;
    const next = multi
      ? picks.includes(v)
        ? picks.filter((x) => x !== v)
        : [...picks, v]
      : [v];
    const updated = { ...entries };
    if (next.length) updated[at] = { picks: next, card: item, locked: false };
    else delete updated[at];
    set({ ...round, entries: updated });
  }
  function move(to) {
    if (to < 0 || to > total) return;
    const updated = complete(selected)
      ? { ...entries, [at]: { ...selected, locked: true } }
      : entries;
    const visited = round.visited.includes(to)
      ? round.visited
      : [...round.visited, to];
    set({ ...round, at: to, entries: updated, visited });
    if (to !== at)
      document.querySelector(".qcard")?.scrollIntoView({ block: "start" });
  }
  function download() {
    try {
      report(title, rows, total, grade);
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
          {notes
            ? "From your notes"
            : pool[0].strategy
              ? "Study skills"
              : "Chapter practice"}{" "}
          · {x.book}
        </small>
        <h2>{x.title}</h2>
        <progress aria-label="Quiz progress" value={attempted} max={total} />
        {item ? (
          <>
            <div className="qtype">
              <strong>
                Question {at + 1} of {total}
              </strong>
              <span>
                {multi
                  ? "MSQ · Select both answers"
                  : "MCQ · Select one answer"}
              </span>
            </div>
            {item.strategy && (
              <p>
                Choose the checklist that best fits each reading task for this
                chapter.
              </p>
            )}
            {multi && (
              <p>
                Select one answer for each numbered task. Uncheck a choice to
                change it.
              </p>
            )}
            <h3>{item.q}</h3>
            <div
              className={"choices " + (item.strategy ? "long" : "")}
              role={multi ? "group" : "radiogroup"}
              aria-label={multi ? "Select both answers" : "Select one answer"}
            >
              {item.options.map((v, i) => {
                const picked = picks.includes(v);
                return (
                  <label
                    key={v}
                    className={
                      "choice " +
                      (locked
                        ? item.answers.includes(v)
                          ? "right"
                          : picked
                            ? "wrong"
                            : ""
                        : picked
                          ? "chosen"
                          : "")
                    }
                  >
                    <input
                      type={multi ? "checkbox" : "radio"}
                      name={"question-" + at}
                      checked={picked}
                      disabled={
                        !!locked || !!(multi && complete(selected) && !picked)
                      }
                      onChange={() => choose(v)}
                    />
                    <b>{"ABCD"[i]}</b> <span>{v}</span>
                    {locked &&
                      picked &&
                      (locked && !item.answers.includes(v) ? (
                        <X size={16} aria-hidden="true" />
                      ) : (
                        <Check size={16} aria-hidden="true" />
                      ))}
                  </label>
                );
              })}
            </div>
            {!locked && (
              <div className="confirmChoice">
                <button
                  className="primary"
                  disabled={!complete(selected)}
                  onClick={() => move(at)}
                >
                  Check answer
                </button>
                <small role="status">
                  {picks.length} of {item.answers.length} selected
                </small>
                <small>Moving on submits a complete answer.</small>
              </div>
            )}
            {locked && (
              <div
                role="status"
                className={
                  "qfeedback " + (isCorrect(item, picks) ? "pass" : "")
                }
              >
                <strong>
                  {isCorrect(item, picks) ? "Correct!" : "Incorrect"}
                </strong>
                <p>Your answer · {picks.join(" • ")}</p>
                {!isCorrect(item, picks) && (
                  <p>Correct answer · {item.answers.join(" • ")}</p>
                )}
                {!item.strategy && <p>{item.why}</p>}
              </div>
            )}
          </>
        ) : (
          <>
            <h3>
              {rows.length === total ? "Quiz complete" : "Results so far"} ·{" "}
              {correct} of {total} correct
            </h3>
            {rows.length < total && (
              <button
                className="primary"
                onClick={() =>
                  move(order.findIndex((_, i) => !entries[i]?.locked))
                }
              >
                Return to unfinished questions
              </button>
            )}
          </>
        )}
        <div className="qnav">
          <button
            className="back"
            disabled={at === 0}
            onClick={() => move(at - 1)}
          >
            <ArrowLeft size={16} /> Previous
          </button>
          {item && (
            <button className="primary" onClick={() => move(at + 1)}>
              {at === total - 1 ? "View results" : "Next"}{" "}
              <ArrowRight size={16} />
            </button>
          )}
        </div>
        <nav className="qmap" aria-label="Question navigator">
          <div className="qlegend">
            <span>Attempted · {attempted}</span>
            <span>Not attempted · {total - attempted}</span>
          </div>
          <div className="qnumbers">
            {order.map((_, i) => (
              <button
                key={i}
                className={entries[i] ? "attempted" : "unattempted"}
                aria-label={
                  "Question " +
                  (i + 1) +
                  (entries[i] ? ", attempted" : ", not attempted")
                }
                aria-current={i === at ? "step" : undefined}
                onClick={() => move(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </nav>
      </section>
      <section className="panel qscore">
        <small>Live score</small>
        <div
          className="qring"
          role="img"
          aria-label={
            correct +
            " correct, " +
            missed +
            " to review, " +
            (total - rows.length) +
            " not graded"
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
          ["Correct", correct],
          ["Needs review", missed],
          ["Not graded", total - rows.length],
        ].map(([label, num], i) => (
          <div className="qkey" key={label}>
            <i style={{ background: ["#168567", "#ed7954", "#eeedf7"][i] }} />
            {label}
            <b>{num}</b>
          </div>
        ))}
        <p>
          {rows.length} of {total} graded
        </p>
        {attempted !== rows.length && (
          <p>Only graded answers count toward your score and PDF.</p>
        )}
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
              set(fresh(order[at] ?? order.at(-1)));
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
                {r.number}. {r.q}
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
