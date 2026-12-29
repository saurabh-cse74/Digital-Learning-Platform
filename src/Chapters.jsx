import React, { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  NotebookPen,
  Search,
  Sparkles,
} from "lucide-react";
import { entries, topicKey, searchKey } from "../server/topics.mjs";

export default function Chapters({ library, initial, save, note, question }) {
  const [name, select] = useState(initial?.subject || library.subjects[0].name);
  const [active, open] = useState(initial?.entry || "");
  const [query, search] = useState(initial?.query || "");
  const subject = library.subjects.find((s) => s.name === name);
  const rows = entries(subject);
  const reviewed = (x) => library.reviewed.includes(topicKey(x));
  const done = rows.filter(reviewed).length;
  const term = searchKey(query);
  const filtered = rows.filter(
    (x) =>
      !term || searchKey([x.book, x.number, x.title].join(" ")).includes(term),
  );
  const portal = "https://ncert.nic.in/textbook.php";
  return (
    <div className="contents">
      <section className="tochead">
        <label>
          Subject
          <select
            value={name}
            aria-label="Index subject"
            onChange={(e) => {
              select(e.target.value);
              open("");
              search("");
            }}
          >
            {library.subjects.map((s) => (
              <option key={s.name}>{s.name}</option>
            ))}
          </select>
        </label>
        <label>
          Find in subject
          <input
            type="search"
            value={query}
            onChange={(e) => search(e.target.value)}
            placeholder="Chapter, book or topic"
          />
        </label>
        <div className="readcount">
          <strong>
            {done} / {rows.length}
          </strong>{" "}
          reviewed
          <progress value={done} max={rows.length || 1} />
        </div>
      </section>
      {!filtered.length && (
        <p>No topics match. Try another title or subject.</p>
      )}
      {subject.books.map((book, i) => {
        const items = filtered.filter((x) => x.book === book.book);
        if (!items.length) return null;
        const ncert = book.kind === "NCERT";
        return (
          <section className="tocbook" key={book.book}>
            <div className="booktop">
              <span className="tile c0">
                <BookOpen />
              </span>
              <div>
                <small>
                  {book.kind} · Class {library.grade}
                </small>
                <h2>{book.book}</h2>
              </div>
              <div className="booklinks">
                {ncert && (
                  <a
                    href={
                      book.code
                        ? portal +
                          "?" +
                          book.code +
                          "=0-" +
                          (book.slots || book.topics.length)
                        : portal
                    }
                    rel="noreferrer"
                    target="_blank"
                  >
                    NCERT <ExternalLink size={14} />
                  </a>
                )}
                {book.source && (
                  <a href={book.source} rel="noreferrer" target="_blank">
                    {ncert ? "Index source" : "CBSE syllabus"}{" "}
                    <ExternalLink size={14} />
                  </a>
                )}
                {!book.source && subject.direct && (
                  <a href={subject.resource} rel="noreferrer" target="_blank">
                    Board syllabus <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
            {book.kind === "Study outline" && (
              <div className="indexhint">
                Suggested practice areas. Check your school’s prescribed text
                for chapter order.
              </div>
            )}
            {items.map((x) => {
              const selected = active === x.id;
              const label = x.book + " · " + x.number + " · " + x.title;
              const phrase =
                (ncert ? "site:ncert.nic.in " : "site:cbseacademic.nic.in ") +
                "Class " +
                library.grade +
                " " +
                name +
                " " +
                (ncert ? x.book + " " : "") +
                x.title;
              return (
                <div
                  className={"entry " + (selected ? "expanded" : "")}
                  key={x.id}
                >
                  <button
                    className="chapter"
                    aria-expanded={selected}
                    onClick={() => open(selected ? "" : x.id)}
                  >
                    <span className="num">
                      {String(x.number).padStart(2, "0")}
                    </span>
                    <span dir="auto">{x.title}</span>
                    {reviewed(x) && <CheckCircle2 color="#128064" size={17} />}
                    <ChevronDown size={17} />
                  </button>
                  {selected && (
                    <div className="entrytools">
                      <a
                        target="_blank"
                        rel="noreferrer"
                        href={
                          "https://www.google.com/search?q=" +
                          encodeURIComponent(phrase)
                        }
                      >
                        <Search size={15} />
                        Search Google
                      </a>
                      <button
                        onClick={() =>
                          question(
                            "Explain " +
                              x.title +
                              " in " +
                              name +
                              " for Class " +
                              library.grade +
                              " with a worked example.",
                          )
                        }
                      >
                        <Sparkles size={15} />
                        Ask assistant
                      </button>
                      <button onClick={() => note(name, label)}>
                        <NotebookPen size={15} />
                        Add note
                      </button>
                      <button
                        aria-pressed={reviewed(x)}
                        onClick={() =>
                          save("reviewed", name, !reviewed(x), x.id)
                        }
                      >
                        <CheckCircle2 size={15} />
                        {reviewed(x) ? "Reviewed" : "Mark reviewed"}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </section>
        );
      })}
      <p className="sources">
        Numbers follow each book or unit. Edition and syllabus order can vary.
        The NCERT link opens the textbook directory. Source links and Google
        searches need internet access.
      </p>
    </div>
  );
}
