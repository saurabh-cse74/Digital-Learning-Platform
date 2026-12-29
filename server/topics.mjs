export function entries(subject) {
  return (subject.books || []).flatMap(
    ({ book, source, topics, code, offset = 0, numbers, kind }, b) =>
      topics.map((title, t) => ({
        book,
        kind,
        source,
        code,
        title,
        number: numbers?.[t] ?? t + 1 + offset,
        id: b + "." + t,
        subject: subject.name,
      })),
  );
}
export const topicKey = (x) => x.subject + "#" + x.id;
export const searchKey = (s) =>
  s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^\p{L}\p{M}\d]+/gu, " ")
    .trim();
