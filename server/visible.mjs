import { entries, topicKey } from "./topics.mjs";
export function visibleRecords(lib, records) {
  const subjects = new Set(lib.subjects.map((s) => s.name));
  const keys = new Set(
    lib.subjects.flatMap((s) => s.lessons.map((_, i) => s.name + "#" + i)),
  );
  const topics = new Set(lib.subjects.flatMap(entries).map(topicKey));
  return {
    reviewed: (records.reviewed || []).filter((k) => topics.has(k)),
    saved: records.saved.filter((x) => subjects.has(x)),
    notes: records.notes.filter((x) => subjects.has(x.subject)),
    done: records.done.filter((x) => keys.has(x)),
  };
}
