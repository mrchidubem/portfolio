// Prints the built /resume page to the CV PDF with Microsoft Edge (headless), so the PDF always matches the page.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync, statSync } from "node:fs";
import { execFile } from "node:child_process";
import { extname, join, resolve } from "node:path";

const root = resolve("dist");
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml" };
const server = createServer(async (req, res) => {
  let path = join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!extname(path)) path += ".html";
  if (!existsSync(path) || !statSync(path).isFile()) { res.writeHead(404).end(); return; }
  res.writeHead(200, { "content-type": types[extname(path)] || "application/octet-stream" }).end(await readFile(path));
}).listen(0, "127.0.0.1");
await new Promise((r) => server.once("listening", r));
const port = server.address().port;
// any Chromium browser can print the page: Chrome first, Edge as a fallback
const edge = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe"].find(existsSync);
if (!edge) throw new Error("Chrome or Edge is needed to print the CV PDF");
const out = resolve("dist/Joseph-Chidubem-Okafor-CV.pdf");
// waits without blocking, so this same process can keep serving the pages Edge asks for
await new Promise((ok, fail) => {
  const child = execFile(edge, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=4000", `--print-to-pdf=${out}`, `http://127.0.0.1:${port}/resume`], { timeout: 60_000 }, (err) => (err && !existsSync(out) ? fail(err) : ok()));
  child.on("error", fail);
});
server.close();
if (!existsSync(out) || statSync(out).size < 10_000) throw new Error("the CV PDF was not written");
console.log("CV PDF written:", Math.round(statSync(out).size / 1024), "KB");
