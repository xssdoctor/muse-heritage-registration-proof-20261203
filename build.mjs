import { mkdirSync, writeFileSync } from "node:fs";
import { cardCopy } from "heritage-registration-card-runtime";

const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(cardCopy.title)}</title>
  </head>
  <body><main><h1>${escapeHtml(cardCopy.heading)}</h1><p>${escapeHtml(cardCopy.body)}</p></main></body>
</html>`;

mkdirSync(new URL("./dist/", import.meta.url), { recursive: true });
writeFileSync(new URL("./dist/index.html", import.meta.url), html, "utf8");
console.log("built dist/index.html from the locked registration-card runtime");
