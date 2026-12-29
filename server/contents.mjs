import data from "./chapters.json" with { type: "json" };
export function attachIndex(lib) {
  return {
    ...lib,
    subjects: lib.subjects.map((s) => ({
      ...s,
      books: data[lib.grade][s.name],
    })),
  };
}
