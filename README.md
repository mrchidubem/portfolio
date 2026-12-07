# Joseph Chidubem Okafor · Portfolio

**[portfolio.josephokafor.workers.dev](https://portfolio.josephokafor.workers.dev)** · **[Résumé (PDF)](https://portfolio.josephokafor.workers.dev/Joseph-Chidubem-Okafor-CV.pdf)**

Software engineer in Lagos. I build software people trust with their money and their work: payments, real-time apps and the services behind them.

<img alt="The portfolio's first screen: the headline, the work and the numbers" src="docs/screens/portfolio-home.png" width="100%">

## How the site is built

| Part | Choice | Why |
|:--|:--|:--|
| Pages | React 19 + TypeScript, rendered to static HTML at build time | every route ships as complete HTML; no framework runs in the visitor's browser |
| Styling | Tailwind CSS 4 with design tokens in one place | one system for light and dark |
| Browser script | about 2 KB | the clock, copying the email, menus |
| Motion | CSS only | the first paint never waits for a script |
| Hosting | Cloudflare Workers static assets at the edge | pre-built pages, a real 404, security headers written by the build |
| Security | Content-Security-Policy with script hashes, HSTS, nosniff, frame denial | |
| Résumé | the CV page and the PDF come from one data file | they can never say different things |


## Source code

The code lives in a private repository. I'm glad to walk an engineering team through it, live and in detail.

**[mrchidubem8@gmail.com](mailto:mrchidubem8@gmail.com)** · [Portfolio](https://portfolio.josephokafor.workers.dev) · [LinkedIn](https://www.linkedin.com/in/dubicventures)
