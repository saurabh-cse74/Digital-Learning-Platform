import React, { useState } from "react";
import { ArrowRight, RotateCcw, CheckCircle2 } from "lucide-react";
function unique(subjects) {
  const seen = new Set();
  return subjects
    .flatMap((s) => s.lessons.map((l) => ({ ...l, subject: s.name })))
    .filter((l) => {
      if (seen.has(l.q)) return false;
      seen.add(l.q);
      return true;
    });
}
export default function Revision({ library }) {
  const [filter, select] = useState("All subjects"),
    [round, begin] = useState([]),
    [answers, set] = useState([]),
    [i, next] = useState(0);
  const subjects = library.subjects.filter(
    (s) =>
      filter === "All subjects" ||
      (filter === "Bookmarks" && library.saved.includes(s.name)) ||
      s.name === filter,
  );
  const pool = unique(subjects);
  function restart(items) {
    const deck = [...items];
    for (let k = deck.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      [deck[k], deck[j]] = [deck[j], deck[k]];
    }
    begin(deck.slice(0, 5));
    set([]);
    next(0);
  }
  const l = round[i],
    selected = answers[i],
    missed = round.filter((item, k) => answers[k] !== item.answer);
  if (!round.length)
    return (
      <section className="panel revision">
        <h2>Quick practice</h2>
        <p>
          Try up to five different questions. Check each answer, then revisit
          anything you missed.
        </p>
        <label>
          Practice set
          <select value={filter} onChange={(e) => select(e.target.value)}>
            {[
              "All subjects",
              "Bookmarks",
              ...library.subjects.map((s) => s.name),
            ].map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <p>
          {pool.length
            ? Math.min(5, pool.length) +
              " question" +
              (pool.length === 1 ? "" : "s") +
              " in this round"
            : "Bookmark a subject to practice it here."}
        </p>
        <button
          className="primary"
          disabled={!pool.length}
          onClick={() => restart(pool)}
        >
          Start practice <ArrowRight size={16} />
        </button>
      </section>
    );
  if (!l)
    return (
      <section className="panel revision">
        <small>Round complete</small>
        <h2>
          {round.length - missed.length} of {round.length} correct
        </h2>
        {missed.map((x) => (
          <p key={x.q}>
            <strong>{x.q}</strong>
            <br />
            {x.options[x.answer]}
          </p>
        ))}
        <div className="actions">
          {!!missed.length && (
            <button className="primary" onClick={() => restart(missed)}>
              <RotateCcw size={16} />
              Retry missed
            </button>
          )}
          <button onClick={() => begin([])}>New round</button>
        </div>
      </section>
    );
  return (
    <section className="panel revision">
      <small>
        {l.subject} · Question {i + 1} of {round.length}
      </small>
      <progress
        aria-label="Round progress"
        max={round.length}
        value={answers.length}
      />
      <h2>{l.q}</h2>
      {l.options.map((o, j) => (
        <button
          key={j}
          disabled={selected !== undefined}
          className={
            "choice " +
            (selected !== undefined && j === l.answer
              ? "right"
              : selected === j
                ? "wrong"
                : "")
          }
          onClick={() => set([...answers, j])}
        >
          {o}
          {selected !== undefined && j === l.answer && (
            <CheckCircle2 size={17} />
          )}
        </button>
      ))}
      {selected !== undefined && (
        <div role="status">
          <h3>
            {selected === l.answer
              ? "Correct!"
              : "Answer: " + l.options[l.answer]}
          </h3>
          <p>{l.text.split("\n")[0]}</p>
          <button className="primary" onClick={() => next(i + 1)}>
            {i === round.length - 1 ? "View score" : "Next question"}
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </section>
  );
}
