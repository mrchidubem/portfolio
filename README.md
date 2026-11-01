# Joseph Chidubem Okafor · Portfolio

Source of [portfolio.josephokafor.workers.dev](https://portfolio.josephokafor.workers.dev): a personal site written in React and TypeScript, rendered to static HTML at build time and served from Cloudflare's edge.

## How it is built

| Part | Choice | Why |
|---|---|---|
| Pages | React 19 + TypeScript, rendered at build time | every route ships as complete HTML; no framework runs in the visitor's browser |
| Styling | Tailwind CSS 4 | design tokens in one place (`src/index.css`) |
| Browser script | `src/client.ts`, about 2.5 KB compressed | copy email, Lagos time, glass header, phone tab bar, count-up results |
| Scroll motion | CSS scroll-driven animations (`src/index.css`) | word-by-word statement, stacking project cards, reveals: run by the browser, no script; plain fades where unsupported |
| Desktop extras | Lenis smooth scroll, cursor, magnetic buttons (`src/desktop.ts`) | loaded only with a mouse, skipped when the visitor asks for reduced motion |
| Light field | WebGL shader (`src/aurora.ts`), started after the page loads | only on a real graphics chip; low resolution, 30 fps on phones, paused off screen; a CSS gradient stands in otherwise |
| Entrances | CSS only (letters rising, fades) and cross-page view transitions | the first paint never waits for a script |
| Fonts | Geist, Geist Mono, Instrument Serif, self-hosted | no third-party requests |
| Hosting | Cloudflare Workers static assets | pre-built pages at the edge; a real 404 status for unknown paths |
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
