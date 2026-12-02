import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const template = readFileSync(resolve(root, "dist", "index.html"), "utf8");
const serverEntry = resolve(root, "build", "server", "entry-server.js");
const { render } = await import(pathToFileURL(serverEntry).href);

const routes = [
  ["/", "dist/index.html"],
  ["/lodge", "dist/lodge/index.html"],
  ["/contact", "dist/contact/index.html"],
];

if (!template.includes("<!--seo:start-->") || !template.includes("<!--seo:end-->")) {
  throw new Error("dist/index.html is missing seo markers");
}

for (const [url, rel] of routes) {
  const { html, head } = render(url);
  const body = html.replace(/^(?:<link\b[^>]*>)+/, "");
  if (!body.includes("<h1")) {
    throw new Error(`Prerender for ${url} did not include an h1`);
  }
  const page = template
    .replace(
      /<!--seo:start-->[\s\S]*?<!--seo:end-->/,
      `<!--seo:start-->\n    ${head}\n    <!--seo:end-->`,
    )
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  const file = resolve(root, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page);
  console.log(`prerendered ${url} -> ${rel} (${body.length} chars)`);
}
