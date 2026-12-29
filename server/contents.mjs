import data from "./chapters.json" with { type: "json" };
import { councilBooks } from "./cisce.mjs";
export function attachIndex(lib) {
  return {
    ...lib,
    subjects: lib.subjects.map((s) => ({
      ...s,
      books:
        lib.board === "CBSE"
          ? data[lib.grade][s.name] || []
          : councilBooks(lib.grade, s),
    })),
  };
}
