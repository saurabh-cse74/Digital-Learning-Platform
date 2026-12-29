import { workedCheck } from "./practiceCards.js";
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

export default function Chapters({
  library,
  initial,
  practice,
  save,
  note,
  question,
}) {
  const [name, select] = useState(initial?.subject || library.subjects[0].name);
  const [active, open] = useState(initial?.entry || "");
  const [query, search] = useState(initial?.query || "");
  const subject = library.subjects.find((s) => s.name === name);
  const rows = entries(subject);
  const reviewed = (x) => library.reviewed.includes(topicKey(x));
  const done = rows.filter(reviewed).length;
  const council = library.board === "CISCE";
  const label = council
    ? library.grade > 10
      ? "ISC"
      : library.grade < 9
        ? "CISCE"
        : "ICSE"
    : "CBSE";
  const term = searchKey(query).replace(/^(chapter|unit|lesson) (\d+)$/, "$2");
  function jump(id) {
    search("");
    open(id);
    requestAnimationFrame(() =>
      document
        .getElementById("topic-" + id)
        ?.scrollIntoView({ block: "center" }),
    );
  }
  React.useEffect(() => {
    if (initial?.entry) jump(initial.entry);
  }, [initial]);
  const firstUnread = rows.find((x) => !reviewed(x));

  const filtered = rows.filter(
    (x) =>
      !term ||
      (/^\d+$/.test(term)
        ? x.number === Number(term)
        : searchKey([x.book, x.title].join(" ")).includes(term)),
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
      <div className="coursebar">
        <div>
          <small>
            {label} · Class {library.grade}
          </small>
          <strong>{name}</strong>
          <span>
            {rows.length} topics · {subject.lessons.length} practice{" "}
            {subject.lessons.length === 1 ? "lesson" : "lessons"}
          </span>
        </div>
        <button onClick={() => practice(subject, 0)}>Practice quiz</button>
        {firstUnread && (
          <button className="primary" onClick={() => jump(firstUnread.id)}>
            {done ? "Continue" : "Start course"}
          </button>
        )}
      </div>
      {!filtered.length && (
        <p>No topics match. Try another title or subject.</p>
      )}
      {subject.books.map((book, i) => {
        const items = filtered.filter((x) => x.id.split(".")[0] === String(i));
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
                    {ncert
                      ? "Index source"
                      : council
                        ? "CISCE reference"
                        : "CBSE syllabus"}{" "}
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
            {book.kind === "Course outline" && (
              <div className="indexhint">
                Suggested course order. Check your school’s textbook and
                elective choices.
              </div>
            )}
            {book.kind.startsWith("ICSE options") && (
              <div className="indexhint">
                Study the books selected by your school. The story and poetry
                sections belong to the same collection.
              </div>
            )}
            {book.kind === "Study outline" && (
              <div className="indexhint">
                Suggested practice areas. Check your school’s prescribed text
                for chapter order.
              </div>
            )}
            {items.map((x) => {
              const selected = active === x.id;
              const pos = rows.indexOf(x);
              const check = workedCheck(library, x);
              const slot = Number(x.id.split(".")[1]) + 1;
              const chapterLink =
                ncert && book.code && !book.slots
                  ? portal +
                    "?" +
                    book.code +
                    "=" +
                    slot +
                    "-" +
                    book.topics.length
                  : null;
              const label = x.book + " · " + x.number + " · " + x.title;
              const phrase =
                (council
                  ? "site:cisce.org "
                  : ncert
                    ? "site:ncert.nic.in "
                    : "site:cbseacademic.nic.in ") +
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
                  id={"topic-" + x.id}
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
                    <>
                      <div className="studycard">
                        {check ? (
                          <>
                            <strong>Quick check</strong>
                            <p>{check[0]}</p>
                            <details>
                              <summary>Show solution</summary>
                              <p>{check[1]}</p>
                            </details>
                          </>
                        ) : (
                          <>
                            <strong>Study task</strong>
                            <p>{activity(name, library.grade, book.book)}</p>
                          </>
                        )}
                        {chapterLink && (
                          <a
                            target="_blank"
                            rel="noreferrer"
                            href={chapterLink}
                          >
                            Open in NCERT <ExternalLink size={13} />
                          </a>
                        )}
                      </div>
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
                      <div className="stepper">
                        <button
                          disabled={!pos}
                          onClick={() => jump(rows[pos - 1].id)}
                        >
                          ← Previous
                        </button>
                        <span>
                          {pos + 1} of {rows.length}
                        </span>
                        <button
                          disabled={pos === rows.length - 1}
                          onClick={() => jump(rows[pos + 1].id)}
                        >
                          Next →
                        </button>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </section>
        );
      })}
      <p className="sources">
        Numbers follow each book or unit. Edition and syllabus order can vary.
        Use your prescribed edition to check the sequence. Source links and
        Google searches need internet access.
      </p>
    </div>
  );
}

function activity(name, grade, book) {
  if (grade < 3)
    return /English|Hindi|Literature/.test(name)
      ? "Read the page aloud. Point to a word you know, then draw what it means."
      : "Draw one example you can find at home. Name its parts and describe it to someone.";
  if (/Caesar|Treasure Chest/.test(book))
    return "Choose one turning point or striking image. Explain how a word or action changes your understanding of the speaker. Support your reading with a short quotation.";
  if (/Mathematics|Book Keeping|Accountancy/.test(name))
    return "List the known quantities and the unknown. Work through one example, then change a value and check your answer by reversing the calculation.";
  if (/History|Social|Political|Legal/.test(name))
    return "Choose a claim from the reading. Identify who made it, the evidence behind it and one viewpoint it leaves out.";
  if (/Geography|Environment|World Around/.test(name))
    return "Draw a labelled map or diagram. Mark one pattern and explain how it affects people or other living things.";
  if (/Science|Biology|Chemistry|Physics/.test(name))
    return "Sketch the process or system. Label its parts, predict the effect of one change and compare the prediction with your textbook.";
  if (/Economics|Commerce|Business/.test(name))
    return "Use a local market as an example. Identify a decision, explain the trade-off and show how a change in cost might affect it.";
  if (/Computer|Computational|Robotics|Data Science/.test(name))
    return "Outline a small example with an input and expected result. Trace each step and test what happens with an unusual input.";
  if (
    /Art|Music|Dance|Vocal|Melodic|Percussion|Physical|Skill|Vocational|SUPW|Yoga|Cookery/.test(
      name,
    )
  )
    return "Study a demonstration. Identify the technique, record its steps and name one way to judge the finished result.";
  if (/Psychology|Sociology/.test(name))
    return "Describe a classroom example, identify the concept it illustrates and consider an alternative explanation.";
  return grade < 6
    ? "Find three new words in the lesson. Use each in a sentence and retell the main idea in your own words."
    : "Read a passage from the assigned material. Explain its central idea, identify two supporting details and write a short response in your own words.";
}
