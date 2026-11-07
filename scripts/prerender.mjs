// After the build: render every route to complete HTML. Visitors get finished pages plus one small script;
// no framework runs in the browser. "/work/kyrier" becomes dist/work/kyrier.html (served at /work/kyrier).
// It also writes the security headers, with a hash for each inline script so the policy allows exactly those.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

const { render, pages } = await import(pathToFileURL("dist-ssr/entry-server.js").href);
const template = readFileSync("dist/index.html", "utf8");
const site = "https://portfolio-next.josephokafor.workers.dev";
const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
// real apostrophes and quotes in the words people read; code samples and scripts stay exactly as written
const curly = (t) => t.replace(/(^|[\s(\[])&quot;/g, "$1\u201c").replace(/&quot;/g, "\u201d").replace(/&#x27;/g, "\u2019");
const typeset = (html) => html.replace(/<(pre|code|script|style)\b[\s\S]*?<\/\1>|>([^<]+)(?=<)/g, (m, skip, text) => (skip ? m : `>${curly(text)}`));

for (const p of pages) {
  const html = typeset(render(p.url));
  if (!html.includes("<h1")) throw new Error(`${p.url} rendered without a heading`);
  if (/\(to fill\)/.test(html)) throw new Error(`${p.url} contains an unfilled placeholder`);
  const out = template
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
    .replace(/<title>[^<]*<\/title>/, `<title>${attr(p.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${attr(p.description)}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${attr(p.title)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${attr(p.description)}">`)
    .replaceAll(`${site}/"`, `${site}${p.url === "/" ? "/" : p.url}"`);
  mkdirSync(dirname(p.file), { recursive: true });
  writeFileSync(p.file, out);
  console.log("prerendered", p.url.padEnd(17), `${Math.round(out.length / 1024)} KB`);
}

// Content-Security-Policy: scripts only from this site plus the exact inline scripts in the page
const inline = [...template.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => `'sha256-${createHash("sha256").update(m[1]).digest("base64")}'`);
const csp = ["default-src 'self'", `script-src 'self' ${inline.join(" ")}`, "style-src 'self' 'unsafe-inline'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'", "frame-ancestors 'none'", "base-uri 'self'", "form-action 'self'", "object-src 'none'", "upgrade-insecure-requests"].join("; ");
// the file may have Windows line endings: normalise, then add the policy under the rule for every path ("/*")
const base = readFileSync("dist/_headers", "utf8").replace(/\r\n/g, "\n");
if (!/^\/\*$/m.test(base)) throw new Error("_headers has no /* rule");
const headers = base.replace(/^\/\*$/m, `/*\n  Content-Security-Policy: ${csp}\n  Strict-Transport-Security: max-age=31536000; includeSubDomains\n  Cross-Origin-Opener-Policy: same-origin`);
writeFileSync("dist/_headers", process.env.PREVIEW ? headers.replace(/^\/\*$/m, "/*\n  X-Robots-Tag: noindex") : headers);
console.log("security headers written,", inline.length, "inline script hash(es)");
rmSync("dist-ssr", { recursive: true, force: true });
