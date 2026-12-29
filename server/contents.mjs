import data from "./chapters.json" with { type: "json" };
export function attachIndex(lib) {
  if (lib.board !== "CBSE") return lib;
  return {
    ...lib,
    subjects: lib.subjects.map((s) => ({
      ...s,
      books: data[lib.grade][s.name] || [],
    })),
  };
}
