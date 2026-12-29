import { entries, searchKey } from "./topics.mjs";
export function searchLibrary(lib, q) {
  const terms = [
    ...new Set(searchKey(q).match(/[\p{L}\p{M}\d]+/gu) || []),
  ].filter(
    (w) =>
      w.length > 1 &&
      ![
        "what",
        "is",
        "are",
        "the",
        "how",
        "of",
        "in",
        "to",
        "and",
        "me",
        "explain",
        "about",
        "for",
        "give",
        "can",
        "does",
        "do",
        "you",
        "please",
      ].includes(w),
  );
  const lessons = lib.subjects
    .flatMap((s) =>
      (s.lessons.length ? s.lessons : [{}]).map((l, index) => {
        const title = [s.name, s.title, l.name].join(" ").toLowerCase();
        const score = terms.reduce(
          (v, t) =>
            v +
            (title.includes(t) ? 5 : l.text?.toLowerCase().includes(t) ? 1 : 0),
          0,
        );
        return { subject: s.name, index, topic: l.name, text: l.text, score };
      }),
    )
    .filter((r) => r.score)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);
  const query = searchKey(q);
  const chapterNumber = query.match(/(?:chapter|unit|lesson) +(\d+)\b/)?.[1];
  const chapters = lib.subjects
    .flatMap(entries)
    .map((x) => {
      const title = searchKey(x.title);
      const label = searchKey(
        [x.subject, x.book, "chapter", x.number, x.title].join(" "),
      );
      const score =
        (chapterNumber && Number(chapterNumber) === x.number ? 10 : 0) +
        terms.reduce(
          (n, t) => n + (title.includes(t) ? 5 : label.includes(t) ? 2 : 0),
          0,
        ) +
        (query && query === title ? 20 : 0);
      return {
        topic: x.title,
        subject: x.subject,
        entry: x.id,
        score,
        text: x.book + " · " + x.number + " · " + x.title,
      };
    })
    .filter((x) => x.score > 0);
  const results = [...lessons, ...chapters]
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);
  const local = results[0];
  let reply =
    local?.text ||
    (results.length
      ? "Open the matching subject below to explore its resources."
      : "No match in this library. Try a subject or a shorter topic.");
  return {
    reply,
    results,
    matches: results.map(({ subject, index, topic, entry }) => ({
      entry,
      subject,
      index,
      topic,
    })),
  };
}
