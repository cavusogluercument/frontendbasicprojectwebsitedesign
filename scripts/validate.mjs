import { readFileSync, existsSync } from "node:fs";

const html = readFileSync("index.html", "utf8");
const css = readFileSync("style.css", "utf8");
const js = readFileSync("app.js", "utf8");
const errors = [];

function assert(condition, message) {
  if (!condition) errors.push(message);
}

assert(/<!doctype html>/i.test(html), "Missing HTML5 doctype.");
assert(/<html lang="tr">/.test(html), "Document language should be Turkish.");
assert(/<meta name="viewport"/.test(html), "Missing responsive viewport metadata.");
assert(/<title>[^<]+<\/title>/.test(html), "Missing document title.");
assert(/rel="canonical"/.test(html), "Missing canonical URL.");
assert(/application\/ld\+json/.test(html), "Missing structured data.");
assert(/og:image/.test(html), "Missing social sharing image metadata.");

for (const file of [
  "style.css",
  "app.js",
  "assets/favicon.svg",
  "assets/og-cover.svg",
  "404.html",
  "robots.txt",
  "sitemap.xml"
]) {
  assert(existsSync(file), `Required file is missing: ${file}`);
}

const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
for (const match of html.matchAll(/\bhref="#([^"]+)"/g)) {
  assert(ids.has(match[1]), `Anchor target does not exist: #${match[1]}`);
}

assert(html.includes('href="style.css"'), "Stylesheet is not linked.");
assert(html.includes('src="app.js"'), "JavaScript is not linked.");
assert(css.includes("@media(max-width:680px)"), "Mobile breakpoint is missing.");
assert(css.includes(":focus-visible"), "Visible keyboard focus styles are missing.");
assert(js.includes("aria-expanded"), "Accessible menu state is missing.");
assert(js.includes("event.key === 'Escape'"), "Escape key menu support is missing.");
assert(js.includes("navLinks.classList.toggle"), "Mobile navigation toggle is missing.");

if (errors.length) {
  console.error("Website validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log("Website validation passed.");
console.log(`Checked ${ids.size} HTML IDs, SEO metadata, structured data, required files, responsive styles and navigation behavior.`);
