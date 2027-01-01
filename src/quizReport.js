// Render with the browser's fonts so mixed scripts and math symbols survive export.
// JPEG pages avoid uploading any student's answers to a conversion service.
function pdf(images) {
  const chunks = [],
    offsets = [0];
  let pos = 0;
  const add = (part) => {
    chunks.push(part);
    pos += part.length;
  };
  function obj(id, text) {
    offsets[id] = pos;
    add(id + " 0 obj\n" + text + "\n");
  }
  const end = () => add("endobj\n");
  add("%PDF-1.4\n");
  obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
  end();
  obj(
    2,
    "<< /Type /Pages /Count " +
      images.length +
      " /Kids [" +
      images.map((_, i) => 3 + 3 * i + " 0 R").join(" ") +
      "] >>",
  );
  end();
  images.forEach((bytes, i) => {
    const id = 3 + i * 3;
    obj(
      id,
      "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im " +
        (id + 1) +
        " 0 R >> >> /Contents " +
        (id + 2) +
        " 0 R >>",
    );
    end();
    obj(
      id + 1,
      "<< /Type /XObject /Subtype /Image /Width 1190 /Height 1684 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " +
        bytes.length +
        " >>\nstream",
    );
    add(bytes);
    add("\nendstream\n");
    end();
    const stream = "q 595 0 0 842 0 0 cm /Im Do Q\n";
    obj(
      id + 2,
      "<< /Length " + stream.length + " >>\nstream\n" + stream + "endstream",
    );
    end();
  });
  const start = pos;
  add("xref\n0 " + offsets.length + "\n0000000000 65535 f \n");
  offsets
    .slice(1)
    .forEach((o) => add(String(o).padStart(10, "0") + " 00000 n \n"));
  add(
    "trailer\n<< /Size " +
      offsets.length +
      " /Root 1 0 R >>\nstartxref\n" +
      start +
      "\n%%EOF",
  );
  return new Blob(chunks, { type: "application/pdf" });
}
export function report(title, rows, total, grade) {
  const canvas = document.createElement("canvas");
  canvas.width = 1190;
  canvas.height = 1684;
  const c = canvas.getContext("2d"),
    images = [],
    ink = "#1b2140",
    purple = "#623acf",
    green = "#137454",
    orange = "#ad4027";
  const correct = rows.filter((r) => r.ok).length;
  let y;
  function text(t, x, y, size = 26, color = ink, weight = 500) {
    c.font = weight + " " + size + "px sans-serif";
    c.fillStyle = color;
    c.fillText(t, x, y);
  }
  function page() {
    c.fillStyle = "white";
    c.fillRect(0, 0, 1190, 1684);
    text("Aetherius   /   Quiz report", 72, 88, 36, purple, 750);
    text(new Date().toLocaleDateString("en-GB"), 945, 88, 26);
    text(
      "CBSE   /   Class " + grade + "   /   " + "MCQ and MSQ",
      72,
      1620,
      24,
      purple,
    );
    text("Page " + (images.length + 1), 995, 1620, 24);
    y = 154;
  }
  function finish() {
    images.push(
      Uint8Array.from(
        atob(canvas.toDataURL("image/jpeg", 0.91).split(",")[1]),
        (ch) => ch.charCodeAt(0),
      ),
    );
  }
  function lines(t, color = ink, bold = false) {
    if (t.includes("\n")) {
      for (const line of t.split("\n")) lines(line, color, bold);
      return;
    }
    c.font = (bold ? 700 : 500) + " 26px sans-serif";
    let line = "";
    const flush = () => {
      if (y > 1540) {
        finish();
        page();
      }
      text(line, 72, y, 26, color, bold ? 700 : 500);
      y += 38;
      line = "";
    };
    for (const word of t.split(/\s+/)) {
      if (line && c.measureText(line + " " + word).width > 1030) flush();
      if (line) line += " ";
      for (const ch of word) {
        if (c.measureText(line + ch).width > 1040) flush();
        line += ch;
      }
    }
    flush();
  }
  page();
  lines(title, purple, true);
  y += 16;
  lines(
    Math.round((100 * correct) / rows.length) +
      "% accuracy   ·   " +
      correct +
      " correct   ·   " +
      (rows.length - correct) +
      " to review   ·   " +
      (total - rows.length) +
      " unanswered",
    ink,
    true,
  );
  c.fillStyle = "#eeedf7";
  c.fillRect(72, y, 1030, 26);
  c.fillStyle = "#ee7954";
  c.fillRect(72, y, (1030 * rows.length) / total, 26);
  c.fillStyle = "#168567";
  c.fillRect(72, y, (1030 * correct) / total, 26);
  y += 82;
  rows.forEach((r, i) => {
    if (y > 1370) {
      finish();
      page();
    }
    lines(
      "Q" + r.number + (r.q.includes("\n") ? " · MSQ\n" : " · MCQ   ") + r.q,
      ink,
      true,
    );
    lines(
      (r.ok ? "Correct" : "Review") + "   ·   " + r.response,
      r.ok ? green : orange,
    );
    lines("Answer   ·   " + r.answer + (r.why ? "   ·   " + r.why : ""));
    y += 32;
  });
  finish();
  const a = document.createElement("a");
  a.href = URL.createObjectURL(pdf(images));
  a.download = "Aetherius-Class-" + grade + "-Quiz-" + Date.now() + ".pdf";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
