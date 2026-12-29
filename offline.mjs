import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const image = (name) =>
  "data:image/webp;base64," +
  readFileSync("public/" + name + ".webp").toString("base64");
const source = readFileSync("src/main.jsx", "utf8")
  .replace("./remote.js", "./offline.js")
  .replace('"/course" + s.art + ".webp"', "artwork[s.art]");
const banner =
  "const artwork=" +
  JSON.stringify(Array.from({ length: 8 }, (_, i) => image("course" + i))) +
  ";";
const out = await build({
  stdin: {
    contents: source,
    resolveDir: process.cwd() + "/src",
    loader: "jsx",
  },
  banner: { js: banner },
  bundle: true,
  minify: true,
  write: false,
  outdir: "dist",
  external: ["/banner.webp"],
  loader: { ".woff2": "dataurl" },
});
const asset = (ext) => out.outputFiles.find((f) => f.path.endsWith(ext)).text;
const page = readFileSync("public/index.html", "utf8")
  .replace(
    /<link rel="stylesheet".*?\/>/,
    () =>
      "<style>" +
      asset(".css").replace("/banner.webp", image("banner")) +
      "</style>",
  )
  .replace(/<script defer.*?<\/script>/, "")
  .replace(
    "</body>",
    () =>
      "<script>" +
      asset(".js").replaceAll("</script", "<\\/script") +
      "</script></body>",
  );
mkdirSync("dist", { recursive: true });
writeFileSync("dist/Aetherius-Study.html", page);
