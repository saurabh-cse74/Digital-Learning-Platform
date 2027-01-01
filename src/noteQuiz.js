// Make recall questions only when a passage supplies enough different words.
// Each blank is checked against the exact source sentence, not a guessed fact.
export function noteQuiz(source) {
  const sentences = source
    .normalize("NFC")
    .split(/(?<=[.!?।。])\s+|\n+/u)
    .map((t) => t.trim())
    .filter((s) => s.length >= 20 && s.length <= 420);
  const grouped = new Map();
  const stop = new Set(
    "that this when then have were will their from with they there what where which these those into than also about your some very been would could should".split(
      " ",
    ),
  );
  const key = (t) => t.toLowerCase();
  for (const s of sentences) {
    const words = s.match(/[\p{L}\p{M}]+/gu) || [];
    if (words.length < 5) continue;
    for (const word of words) {
      if (word.length < 4 || stop.has(key(word)) || grouped.has(key(word)))
        continue;
      const parts = s.split(/([\p{L}\p{M}]+)/gu);
      const blank = parts
        .map((t) => (key(t) === key(word) ? "_____" : t))
        .join("");
      grouped.set(key(word), {
        q: "Which word completes the line from your notes? " + blank,
        answer: word,
        why: s,
      });
    }
  }
  const unique = [
    ...new Map([...grouped.values()].map((x) => [x.q, x])).values(),
  ];
  if (unique.length < 50) return [];
  return Array.from({ length: 50 }, (_, i) => {
    const pos = Math.floor((i * unique.length) / 50);
    const card = unique[pos];
    const options = [0, 1, 2, 3].map(
      (j) => unique[(pos + 7 * j) % unique.length].answer,
    );
    options.unshift(...options.splice(1 + (i % 4)));
    return { ...card, options };
  });
}
