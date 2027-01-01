import Quiz from "./Quiz.jsx";
import { references, relatedLessons } from "./studySearch.js";
import Chapters from "./Chapters.jsx";
import { entries, searchKey } from "../server/topics.mjs";
import { visibleRecords } from "../server/visible.mjs";
import Revision from "./Revision.jsx";
import React, { useState as state, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  CheckCircle2,
  GraduationCap,
  LayoutDashboard,
  LibraryBig,
  NotebookPen,
  Bookmark,
  Sparkles,
  ChartNoAxesColumn,
  Search,
  ChevronDown,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  ChevronRight,
  Menu,
  X,
  Plus,
  Trash2,
  ExternalLink,
  Atom,
  Calculator,
  Languages,
  Globe,
  School,
  Layers,
  BookMarked,
} from "lucide-react";
import "@fontsource-variable/plus-jakarta-sans";
import "./style.css";
const menu = [
  ["Dashboard", LayoutDashboard],
  ["Class library", LibraryBig],
  ["Bookmarks", Bookmark],
  ["My notes", NotebookPen],
  ["Progress", ChartNoAxesColumn],
  ["AI assistant", Sparkles],
  ["Revision", Layers],
  ["Chapter index", BookMarked],
  ["Chapter quizzes", CheckCircle2],
];
import { get } from "./remote.js";
function App() {
  const [id, select] = state(() => {
    const previous = localStorage.library;
    if (!previous) return "CBSE-1";
    const grade = Number(previous.match(/^[A-Z]+-([1-9]|1[0-2])$/)?.[1]);
    return "CBSE-" + Math.min(grade || 1, 10);
  });
  const grade = Number(id.split("-")[1]);
  const [data, load] = state(null),
    [error, fail] = state(false);
  useEffect(() => {
    let active = true;
    localStorage.library = id;
    get(id)
      .then(
        (x) =>
          active &&
          load(
            x.stored
              ? x
              : {
                  ...x,
                  ...JSON.parse(localStorage.getItem("shelf:" + id) || "{}"),
                },
          ),
      )
      .catch(() => active && fail(true));
    return () => {
      active = false;
    };
  }, [id]);
  if (error)
    return (
      <main>
        <h2>Library unavailable</h2>
        <p>Check the server and MongoDB connection.</p>
        <button onClick={() => location.reload()}>Retry</button>
      </main>
    );
  if (data?._id !== id) return <main>Opening your library…</main>;
  return <Library key={id} {...{ id, grade, select, initial: data }} />;
}
function Library({ id, grade, select, initial }) {
  const [resume] = state(() => {
    try {
      const p = JSON.parse(sessionStorage.quizPage);
      return p?.id === id && initial.subjects.some((s) => s.name === p.subject)
        ? p
        : null;
    } catch {
      return null;
    }
  });
  const [target, setTarget] = state(resume);
  const [records, set] = state(initial),
    d = { ...records, ...visibleRecords(records, records) },
    [page, go] = state(resume ? 8 : 0),
    [open, toggle] = state(false),
    [query, search] = state(""),
    [group, filter] = state("All"),
    [subject, read] = state(null),
    [index, step] = state(0),
    [answer, choose] = state(null),
    [draft, write] = state(""),
    [noteFor, setFor] = state(d.subjects[0].name),
    [q, ask] = state(""),
    [broad, broaden] = state(true),
    [messages, chat] = state([]),
    [busy, wait] = state(false),
    [problem, warn] = state(""),
    [name, rename] = state(localStorage.student || "Student");
  const label = "CBSE";
  function showChapters(subject, entry = "", query = "") {
    setTarget({ subject, entry, query });
    navigate(7);
  }
  function quizzes(subject, entry) {
    setTarget({ subject, entry });
    navigate(8);
  }
  useEffect(() => {
    if (page !== 8) sessionStorage.removeItem("quizPage");
  }, [page, id]);
  function navigate(p) {
    go(p);
    read(null);
    toggle(false);
    search("");
    filter("All");
    window.scrollTo(0, 0);
  }
  function start(s, i) {
    read(s);
    step(
      i ??
        Math.max(
          0,
          s.lessons.findIndex((_, j) => !completed(s, j)),
        ),
    );
    choose(null);
    window.scrollTo(0, 0);
  }
  async function save(type, subject, value, lesson, body) {
    try {
      warn("");
      let update;
      if (!d.stored) {
        const next = {
          notes: records.notes,
          reviewed: records.reviewed || [],
          done: records.done,
          saved: records.saved,
        };
        if (type === "note")
          next.notes = [
            { subject, body, _id: crypto.randomUUID() },
            ...records.notes,
          ];
        else if (type === "delete")
          next.notes = records.notes.filter((n) => n._id !== value);
        else {
          const item = type === "saved" ? subject : subject + "#" + lesson;
          next[type] = (records[type] || []).filter((x) => x !== item);
          if (value) next[type].push(item);
        }
        localStorage.setItem("shelf:" + id, JSON.stringify(next));
        update = next;
      } else
        update = await get(id + "/save", {
          type,
          subject,
          value,
          lesson,
          body,
        });
      set((prev) => ({ ...prev, ...update }));
      if (type === "note") write("");
    } catch {
      warn("Could not save. Check your connection and retry.");
    }
  }
  const completed = (s, i) => d.done.includes(s.name + "#" + i);
  const count = (s) => s.lessons.filter((_, i) => completed(s, i)).length;
  const lessons = d.subjects.filter((s) => s.title);
  const featured = lessons
    .filter((s) => !s.starter)
    .sort(
      (a, b) =>
        Number(count(a) === a.lessons.length) -
          Number(count(b) === b.lessons.length) ||
        Number(count(b) > 0) - Number(count(a) > 0),
    )
    .slice(0, 3);
  const shown = d.subjects.filter(
    (s) =>
      (page !== 2 || d.saved.includes(s.name)) &&
      (group === "All" ||
        group === s.group ||
        (group === "Lessons" && !s.starter)) &&
      [
        s.name,
        s.title,
        ...s.lessons.flatMap((l) => [l.name, l.text]),
        ...entries(s).flatMap((t) => [t.book, t.title]),
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  async function submit(raw, all = broad) {
    const question = raw.trim();
    if (!question || busy) return;
    wait(true);
    ask("");
    const item = {
      question,
      all,
      other: all ? relatedLessons(question, grade) : [],
      matches: [],
      pending: true,
      looking: all,
    };
    chat((a) => [item, ...a]);
    const update = (patch) =>
      chat(([first, ...rest]) => [{ ...first, ...patch }, ...rest]);
    const web =
      all &&
      references(question).then(
        (pages) => update({ pages, looking: false }),
        () => update({ looking: false, webError: true }),
      );
    const local = get(id + "/ask", { question }).then(
      (result) => update({ ...result, pending: false }),
      () =>
        update({
          pending: false,
          mode: "Class search unavailable",
          reply: "Please retry your class search in a minute.",
        }),
    );
    await Promise.all([local, web]);
    wait(false);
  }
  function mark(s) {
    const on = d.saved.includes(s.name);
    return (
      <button
        className={"mark " + (on ? "on" : "")}
        aria-label={(on ? "Remove bookmark for " : "Bookmark ") + s.name}
        onClick={() => save("saved", s.name, !on)}
      >
        <Bookmark size={18} fill={on ? "currentColor" : "none"} />
      </button>
    );
  }
  function row(s, i) {
    const Icon =
      {
        Science: Atom,
        Mathematics: Calculator,
      }[s.name] || [BookOpen, Languages, Globe, BookMarked][i % 4];
    return (
      <article className="row" key={s.name}>
        <button
          onClick={() => {
            const hit =
              query.trim() &&
              entries(s).find((t) =>
                searchKey(t.book + " " + t.title).includes(searchKey(query)),
              );
            if (hit) showChapters(s.name, hit.id);
            else if (page === 1 && !query.trim() && s.books?.length)
              showChapters(s.name);
            else start(s);
          }}
        >
          <span className={"tile c" + s.art}>
            <Icon />
          </span>
          <span>
            {s.name}
            <small>
              {s.books?.length && page === 1
                ? entries(s).length + " entries · " + s.books[0].kind
                : s.starter
                  ? "Practice · " + s.title
                  : s.title}
              {page === 4
                ? " · " + count(s) + " / " + s.lessons.length + " complete"
                : ""}
            </small>
          </span>
        </button>
        {mark(s)}
      </article>
    );
  }
  const current = subject?.lessons[index];
  const scope = label + " · Class " + grade;
  return (
    <>
      {open && (
        <button
          aria-label="Close menu"
          className="overlay"
          onClick={() => toggle(false)}
        />
      )}
      <aside className={open ? "open" : ""}>
        <button className="brand" onClick={() => navigate(0)}>
          <span>
            <GraduationCap size={29} />
          </span>
          Aetherius
        </button>
        <small>WORKSPACE</small>
        {menu.map(([text, Icon], i) => (
          <button
            key={i}
            className={"nav " + (i === page ? "active" : "")}
            onClick={() =>
              i === 8
                ? quizzes(target?.subject || d.subjects[0].name, target?.entry)
                : i === 7
                  ? showChapters(d.subjects[0].name)
                  : navigate(i)
            }
          >
            <Icon size={20} />
            {text}
            {i === 5 && <b>AI</b>}
          </button>
        ))}
        <div className="spacer" />
        <section className="tip">
          <Sparkles />
          <strong>Need a little help?</strong>
          <p>Ask a question or explore a new topic.</p>
          <button onClick={() => navigate(5)}>
            Ask assistant <ArrowRight size={16} />
          </button>
        </section>
        <button className="profile" onClick={() => navigate(9)}>
          <span className="avatar">{name.slice(0, 1).toUpperCase()}</span>
          <span>
            {name}
            <small>{scope}</small>
          </span>
          <ChevronRight size={16} />
        </button>
      </aside>
      <div className="body">
        <header>
          <button
            aria-label="Menu"
            className="mobile"
            onClick={() => toggle(true)}
          >
            <Menu />
          </button>
          <label className="search">
            <Search size={19} />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                go(1);
                read(null);
                filter("All");
                search(e.target.value);
              }}
              placeholder="Search subjects, lessons, topics…"
              aria-label="Search library"
            />
          </label>
          <span className="board-name">
            <School size={17} /> CBSE
          </span>
          <label className="select">
            <Layers size={17} />
            <select
              aria-label="Class"
              value={grade}
              onChange={(e) => {
                const next = "CBSE-" + e.target.value;
                if (page === 8)
                  sessionStorage.quizPage = JSON.stringify({
                    id: next,
                    subject: "Mathematics",
                  });
                select(next);
              }}
            >
              {Array.from({ length: 10 }, (_, i) => (
                <option value={i + 1} key={i}>
                  Class {i + 1}
                </option>
              ))}
            </select>
            <ChevronDown size={15} />
          </label>
          <button
            className="avatar"
            aria-label="Profile"
            onClick={() => navigate(9)}
          >
            {name[0].toUpperCase()}
          </button>
        </header>
        <main>
          {problem && <p role="alert">{problem}</p>}
          {subject ? (
            <>
              <button className="back" onClick={() => read(null)}>
                <ArrowLeft size={17} /> Back to {menu[page]?.[0]}
              </button>
              <h1>{subject.name}</h1>
              <p>{scope}</p>
              <div className="actions">
                <a target="_blank" rel="noreferrer" href={subject.resource}>
                  {subject.direct ? "Open syllabus" : "Board resources"}
                  <ExternalLink size={16} />
                </a>
                {subject.books?.length > 0 && (
                  <button
                    className="primary"
                    onClick={() => showChapters(subject.name)}
                  >
                    <BookMarked size={17} />
                    Chapter index · {entries(subject).length}
                  </button>
                )}
                <button onClick={() => quizzes(subject.name)}>
                  Chapter quizzes
                </button>
                {mark(subject)}
                <button
                  onClick={() => {
                    setFor(subject.name);
                    navigate(3);
                  }}
                >
                  <NotebookPen size={17} /> Notes
                </button>
                <button
                  onClick={() => {
                    ask(
                      "Explain " +
                        (current?.name || subject.name) +
                        " with an example",
                    );
                    navigate(5);
                  }}
                >
                  <Sparkles size={17} /> Ask assistant
                </button>
              </div>
              {current ? (
                <section className="panel">
                  <small>
                    {subject.starter ? "Practice · " : ""}
                    {subject.title} · Lesson {index + 1} of{" "}
                    {subject.lessons.length}
                  </small>
                  <h2>{current.name}</h2>
                  <p>{current.text}</p>
                  <h3>{current.q}</h3>
                  {current.options.map((x, i) => (
                    <button
                      className={"choice " + (answer === i ? "picked" : "")}
                      key={i}
                      onClick={() => {
                        choose(i);
                        if (i === current.answer && !completed(subject, index))
                          save("done", subject.name, true, index);
                      }}
                    >
                      {x}
                    </button>
                  ))}
                  {answer !== null && (
                    <p>
                      {answer === current.answer
                        ? "Correct!"
                        : "Try again. Look back at the example."}
                    </p>
                  )}
                  {completed(subject, index) && <strong>✓ Completed</strong>}
                  <div className="actions">
                    {index > 0 && (
                      <button onClick={() => start(subject, index - 1)}>
                        Previous
                      </button>
                    )}
                    {index + 1 < subject.lessons.length && (
                      <button
                        className="primary"
                        onClick={() => start(subject, index + 1)}
                      >
                        Next lesson <ArrowRight size={16} />
                      </button>
                    )}
                  </div>
                </section>
              ) : (
                <section className="panel">
                  <h2>Study resources</h2>
                  <p>
                    Use the linked{" "}
                    {subject.direct ? "subject syllabus" : "board portal"} to
                    plan your reading. This subject has no built-in lesson yet.
                  </p>
                </section>
              )}
              {d.notes
                .filter((n) => n.subject === subject.name)
                .map((n) => (
                  <p className="panel" key={n._id}>
                    {n.body}
                  </p>
                ))}
            </>
          ) : page === 0 ? (
            <>
              <section className="hero">
                <div>
                  <span className="eyebrow">
                    <span /> {scope}
                  </span>
                  <h1>
                    Welcome back, {name}! <span>👋</span>
                  </h1>
                  <p>Pick a lesson or explore your class library.</p>
                  <button className="primary" onClick={() => navigate(1)}>
                    <LibraryBig size={18} /> Explore library{" "}
                    <ArrowRight size={17} />
                  </button>
                </div>
              </section>
              <div className="title">
                <h2>
                  {featured.some((s) => count(s) && count(s) < s.lessons.length)
                    ? "Continue learning"
                    : "Featured lessons"}
                </h2>
                <button
                  onClick={() => {
                    navigate(1);
                    filter("Lessons");
                  }}
                >
                  View all <ArrowRight size={16} />
                </button>
              </div>
              <div className="cards">
                {featured.map((s) => (
                  <article className="card" key={s.name}>
                    {mark(s)}
                    <button onClick={() => start(s)}>
                      <img alt="" src={"/course" + s.art + ".webp"} />
                      <div>
                        <span className={"tag c" + s.art}>{s.name}</span>
                        <h3>{s.title}</h3>
                        <footer>
                          <BookOpen size={16} />
                          {s.lessons.length} lesson
                          {s.lessons.length === 1 ? "" : "s"}
                          {count(s) > 0 && " · " + count(s) + " done"}
                          <span>
                            <ArrowRight size={18} />
                          </span>
                        </footer>
                      </div>
                    </button>
                  </article>
                ))}
              </div>
              <div className="title">
                <h2>Browse subjects</h2>
                <button onClick={() => navigate(1)}>
                  All subjects <ArrowRight size={16} />
                </button>
              </div>
              <div className="rows">{d.subjects.slice(0, 6).map(row)}</div>
            </>
          ) : (
            <>
              <small>{scope}</small>
              <h1>{menu[page]?.[0] || "Profile"}</h1>
              {(page === 1 || page === 2) && (
                <>
                  {page === 1 && (
                    <button
                      className="primary"
                      onClick={() => showChapters(d.subjects[0].name)}
                    >
                      <BookMarked size={17} />
                      Browse chapter index
                    </button>
                  )}
                  {page === 1 && (
                    <div className="filters">
                      {[
                        "All",
                        "Lessons",
                        ...new Set(d.subjects.map((x) => x.group)),
                      ].map((x) => (
                        <button
                          key={x}
                          className={group === x ? "picked" : ""}
                          onClick={() => filter(x)}
                        >
                          {x === "Lessons" ? "Featured" : x}
                        </button>
                      ))}
                    </div>
                  )}
                  <p>
                    {shown.length} subjects · {label} Class {grade}
                  </p>
                  <div className="rows">{shown.map(row)}</div>
                  {!shown.length && (
                    <button
                      className="primary"
                      onClick={() => navigate(page === 2 ? 1 : 5)}
                    >
                      {page === 2 ? "Explore library" : "Ask assistant"}
                    </button>
                  )}
                </>
              )}
              {page === 3 && (
                <>
                  <form
                    className="panel"
                    onSubmit={(e) => {
                      e.preventDefault();
                      save("note", noteFor, null, null, draft);
                    }}
                  >
                    <select
                      aria-label="Note subject"
                      value={noteFor}
                      onChange={(e) => setFor(e.target.value)}
                    >
                      {d.subjects.map((s) => (
                        <option key={s.name}>{s.name}</option>
                      ))}
                    </select>
                    <textarea
                      required
                      placeholder="Write a study note…"
                      value={draft}
                      maxLength={2500}
                      onChange={(e) => write(e.target.value)}
                    />
                    <button disabled={!draft.trim()} className="primary">
                      <Plus size={18} />
                      Save note
                    </button>
                  </form>
                  {d.notes.map((n) => (
                    <article className="panel" key={n._id}>
                      <strong>{n.subject}</strong>
                      <p>{n.body}</p>
                      <button
                        onClick={() => {
                          if (confirm("Delete this note?"))
                            save("delete", n.subject, n._id);
                        }}
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </article>
                  ))}
                </>
              )}
              {page === 4 && (
                <>
                  <p>
                    {d.done.length} of{" "}
                    {lessons.reduce((a, s) => a + s.lessons.length, 0)} lessons
                    completed. Answer a quiz correctly to record progress.
                  </p>
                  <button className="primary" onClick={() => navigate(6)}>
                    Start revision
                  </button>
                  <br />
                  <div className="rows">{lessons.map(row)}</div>
                </>
              )}
              {page === 5 && (
                <>
                  <section className="panel">
                    <Sparkles color="#7046e9" />
                    <h2>Ask about any study topic</h2>
                    <div
                      className="filters"
                      role="group"
                      aria-label="Search scope"
                    >
                      {[true, false].map((value) => (
                        <button
                          key={String(value)}
                          aria-pressed={broad === value}
                          onClick={() => broaden(value)}
                        >
                          {value ? "All topics" : "Class " + grade + " only"}
                        </button>
                      ))}
                    </div>
                    <p>
                      {broad
                        ? "Search CBSE Classes 1–10 and send your topic to Wikipedia for more information."
                        : "Search this class’s lessons and chapters."}{" "}
                      {d.ai &&
                        "Questions also go to OpenAI for a tutor answer. "}
                      Avoid sharing personal details.
                    </p>
                    <form
                      className="ask"
                      onSubmit={(e) => {
                        e.preventDefault();
                        submit(q);
                      }}
                    >
                      <input
                        aria-label="Question"
                        required
                        maxLength={800}
                        placeholder="Try “What is a black hole?”"
                        value={q}
                        onChange={(e) => ask(e.target.value)}
                      />
                      <button
                        className="primary"
                        aria-label="Send"
                        disabled={busy || !q.trim()}
                      >
                        <Search size={18} /> Search
                      </button>
                    </form>
                    {!q.trim() && !messages.length && (
                      <div className="filters">
                        <small>Try a class topic</small>
                        {lessons.slice(0, 3).map((s) => (
                          <button
                            disabled={busy}
                            key={s.name}
                            onClick={() => submit("Explain " + s.title, false)}
                          >
                            {s.title}
                          </button>
                        ))}
                      </div>
                    )}
                  </section>
                  <div aria-live="polite">
                    {messages.map((m, i) => (
                      <article
                        className="panel answer"
                        key={messages.length - i}
                      >
                        <h3>{m.question}</h3>
                        {m.all && (
                          <a
                            className="back"
                            href={
                              "https://www.google.com/search?safe=active&q=" +
                              encodeURIComponent(m.question)
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Search Google <ExternalLink size={15} />
                          </a>
                        )}
                        {m.pending && <p>Searching Class {grade}…</p>}
                        {m.mode &&
                          (m.matches.length > 0 ||
                            m.mode !== "Library search" ||
                            !m.all) && (
                            <>
                              <small>{m.mode}</small>
                              <p>{m.reply}</p>
                            </>
                          )}
                        {m.matches.map((x) => (
                          <button
                            className="back"
                            key={x.subject + (x.entry || x.index)}
                            onClick={() =>
                              x.entry
                                ? showChapters(x.subject, x.entry)
                                : start(
                                    d.subjects.find(
                                      (s) => s.name === x.subject,
                                    ),
                                    x.index,
                                  )
                            }
                          >
                            {x.subject} · {x.topic}
                            <ChevronRight size={16} />
                          </button>
                        ))}
                        {m.other.map((x, j) => (
                          <section key={j}>
                            <small>
                              CBSE · Class {x.grade} · {x.subject}
                            </small>
                            <h4>{x.title}</h4>
                            <p>{x.text}</p>
                          </section>
                        ))}
                        {m.looking && <p>Searching Wikipedia…</p>}
                        {m.webError && (
                          <p>
                            Wikipedia is unavailable. Use Search Google above to
                            look up the full question.
                          </p>
                        )}
                        {m.pages?.length === 0 && (
                          <p>
                            No Wikipedia results. Try another phrase or search
                            Google above.
                          </p>
                        )}
                        {m.pages?.map((x) => (
                          <section key={x.url}>
                            <small>Wikipedia · CC BY-SA</small>
                            <a
                              className="back"
                              href={x.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {x.title} <ExternalLink size={15} />
                            </a>
                            {x.text && <p>{x.text}</p>}
                          </section>
                        ))}
                      </article>
                    ))}
                  </div>
                </>
              )}
              {page === 6 && <Revision library={d} />}
              {page === 8 && (
                <Quiz library={d} initial={target} openChapter={showChapters} />
              )}
              {page === 7 && (
                <Chapters
                  library={d}
                  quiz={quizzes}
                  initial={target}
                  practice={(s, i) => {
                    setTarget({ subject: s.name });
                    start(s, i);
                  }}
                  save={save}
                  question={(prompt) => {
                    ask(prompt);
                    navigate(5);
                  }}
                  note={(sub, label) => {
                    if (
                      draft.trim() &&
                      !confirm("Replace your unsaved note draft?")
                    )
                      return;
                    setFor(sub);
                    write(label + "\n");
                    navigate(3);
                  }}
                />
              )}
              {page === 9 && (
                <form
                  className="panel"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const v = e.target.student.value.trim();
                    if (v) {
                      localStorage.student = v;
                      rename(v);
                      navigate(0);
                    }
                  }}
                >
                  <label>
                    Display name
                    <input
                      name="student"
                      required
                      maxLength={20}
                      defaultValue={name}
                    />
                  </label>
                  <p>
                    {d.stored
                      ? "Your records use a browser cookie to access MongoDB."
                      : "Your progress, bookmarks and notes are saved on this device."}{" "}
                    Clearing site data loses access. Use the class menu to
                    switch libraries.
                  </p>
                  <button className="primary">Save profile</button>
                </form>
              )}
            </>
          )}
        </main>
      </div>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
