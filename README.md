# Joseph Chidubem Okafor · Portfolio

Source of [portfolio-next.josephokafor.workers.dev](https://portfolio-next.josephokafor.workers.dev): a personal site written in React and TypeScript, rendered to static HTML at build time and served from Cloudflare's edge.

## How it is built

| Part | Choice | Why |
|---|---|---|
| Pages | React 19 + TypeScript, rendered at build time | every route ships as complete HTML; no framework runs in the visitor's browser |
| Styling | Tailwind CSS 4 | design tokens in one place (`src/index.css`) |
| Browser script | `src/client.ts`, about 2 KB compressed | the clock, copying the email address, the phone tab bar, and the parts you can test |
| Motion | CSS only: headings rising, blocks arriving with the scroll, view transitions | the first paint never waits for a script |
| Fonts | Newsreader at display size, Hanken Grotesk, Plex Mono, self-hosted | no third-party requests |
| Hosting | Cloudflare Workers static assets, plus a small worker for `/status` only (`worker/index.js`) | pre-built pages at the edge; a real 404 status for unknown paths; a live check through service bindings |
| Security | Content-Security-Policy with script hashes, HSTS, `nosniff`, frame denial | written by the build (`scripts/prerender.mjs`) |
| CV | `/resume` printed to PDF by the build (`scripts/cv-pdf.mjs`) | the PDF can never drift from the page |

## Content

Everything the site says lives in `src/data.ts`. The build refuses to publish a page that still contains a "(to fill)" placeholder.

## Commands

```sh
npm install
npm run build      # type-check, build, pre-render every page, write headers, print the CV PDF
npx vite preview   # look at the built site on http://localhost:4173
npx wrangler deploy
```

Building the CV PDF needs Google Chrome (or Microsoft Edge) installed.
