import { mkdirSync, writeFileSync } from "node:fs";
import { libraries } from "./server/catalog.mjs";
import { entries } from "./server/topics.mjs";
const rows = [
  [
    "Class",
    "Subject",
    "Type",
    "Book or section",
    "Index",
    "Chapter or topic",
    "Index source or syllabus",
    "NCERT directory",
  ],
];
for (const lib of libraries.filter((l) => l.board === "CBSE")) {
  for (const subject of lib.subjects) {
    for (const x of entries(subject)) {
      const book = subject.books[Number(x.id.split(".")[0])];
      const portal = "https://ncert.nic.in/textbook.php";
      rows.push([
        lib.grade,
        subject.name,
        x.kind,
        x.book,
        x.number,
        x.title,
        x.source || subject.resource || "",
        x.kind === "NCERT"
          ? portal +
            (x.code
              ? "?" + x.code + "=0-" + (book.slots || book.topics.length)
              : "")
          : "",
      ]);
    }
  }
}
mkdirSync("dist", { recursive: true });
const csv = rows
  .map((row) =>
    row
      .map((value) => '"' + String(value).replaceAll('"', '""') + '"')
      .join(","),
  )
  .join("\r\n");
writeFileSync("dist/Aetherius-Chapter-Index.csv", "\uFEFF" + csv + "\r\n");
