import { readFile, rm, writeFile } from "node:fs/promises";

const serverEntry = new URL("../dist/server/entry-server.js", import.meta.url);
const { render } = await import(serverEntry.href);
const htmlPath = new URL("../dist/index.html", import.meta.url);
const html = await readFile(htmlPath, "utf8");
const root = `<div id="root">${render("/")}</div>`;

if (!html.includes('<div id="root"></div>')) {
  throw new Error("Could not find the app root in dist/index.html");
}

await writeFile(htmlPath, html.replace('<div id="root"></div>', root));
await rm(new URL("../dist/server", import.meta.url), { recursive: true, force: true });
