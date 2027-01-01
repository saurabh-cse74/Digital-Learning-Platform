import { libraries } from "../server/catalog.mjs";
import { entries, searchKey } from "../server/topics.mjs";

function topicOf(question) {
  return (
    question
      .trim()
      .replace(
        /^(?:(?:please |can you )?(?:what (?:is|are|was|were)|who (?:is|was)|explain|define|describe|tell me about|give me information about)\s+)(?:(?:the|a|an)\s+)?/i,
        "",
      )
      .replace(/[?？.]+$/, "")
      .trim() || question.trim()
  );
}

export function relatedLessons(question, grade) {
  const topic = searchKey(topicOf(question));
  if (topic.length < 3) return [];
  const hits = [];
  for (const lib of libraries) {
    if (lib.grade === grade) continue;
    for (const s of lib.subjects) {
      const chapters = entries(s).map((x) => ({
        name: x.title,
        text: x.book + " · " + x.number + " · " + x.title,
      }));
      for (const lesson of [...s.lessons, ...chapters]) {
        const title = searchKey(lesson.name);
        if (
          title.length < 3 ||
          hits.some(
            (x) =>
              x.grade === lib.grade &&
              x.subject === s.name &&
              searchKey(x.title) === title,
          )
        )
          continue;
        if (
          (" " + title + " ").includes(" " + topic + " ") ||
          (" " + topic + " ").includes(" " + title + " ")
        ) {
          hits.push({
            grade: lib.grade,
            subject: s.name,
            title: lesson.name,
            text: lesson.text,
            exact: title === topic,
          });
        }
      }
    }
  }
  return hits
    .sort(
      (a, b) =>
        Number(b.exact) - Number(a.exact) ||
        Math.abs(a.grade - grade) - Math.abs(b.grade - grade),
    )
    .slice(0, 3);
}

export async function references(question) {
  const topic = topicOf(question);
  const lang = /[\u0900-\u097F]/.test(topic) ? "hi" : "en";
  const origin = "https://" + lang + ".wikipedia.org";
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    formatversion: "2",
    origin: "*",
    generator: "search",
    gsrsearch: topic.slice(0, 300),
    gsrnamespace: "0",
    gsrlimit: "3",
    prop: "extracts",
    exintro: "1",
    explaintext: "1",
    exchars: "550",
    exlimit: "3",
    redirects: "1",
  });
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6500);
  try {
    const resp = await fetch(origin + "/w/api.php?" + params, {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal: controller.signal,
    });
    if (!resp.ok) throw Error();
    const data = await resp.json();
    if (data.error) throw Error();
    return (data.query?.pages || [])
      .sort((a, b) => a.index - b.index)
      .map((p) => ({
        title: p.title,
        text: p.extract?.trim(),
        url: origin + "/?curid=" + p.pageid,
      }));
  } finally {
    clearTimeout(timer);
  }
}
