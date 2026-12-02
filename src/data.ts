// Everything the site says lives here, so an update is one edit in one file. Every line must be true.

export const person = {
  name: "Joseph Chidubem Okafor",
  first: "Joseph",
  role: "Full-Stack & Distributed Systems Engineer",
  city: "Lagos, Nigeria",
  years: 5,
  email: "mrchidubem8@gmail.com",
  photo: "/img/joseph.webp",
  cv: "/Joseph-Chidubem-Okafor-CV.pdf",
  site: "https://portfolio.josephokafor.workers.dev",
  now: "Building Kyrier at Yuniq Technologies, and working remotely with Oneway",
  links: {
    github: "https://github.com/mrchidubem",
    linkedin: "https://www.linkedin.com/in/dubicventures",
    x: "https://x.com/ChidubemOkafo17",
  },
};

export type Project = {
  slug: "kyrier" | "world-book" | "fransunisoft" | "movieverse" | "hospital" | "ajo" | "beacon" | "enuona";
  name: string;
  year: string;
  status: "At work" | "Live" | "In progress";
  line: string;
  role: string;
  stack: string[];
  url?: string;
  summary: string;
  builtTitle: string;
  built: { title: string; text: string }[];
  hard: { title: string; text: string }[];
  note?: string;
  results?: [string, string][];
};

export const projects: Project[] = [
  {
    slug: "kyrier",
    name: "Kyrier",
    year: "2026",
    status: "At work",
    line: "An email platform for serious senders: Gmail, Outlook, Yahoo, Zoho and any IMAP or SMTP account, from one app.",
    role: "Backend engineer: Auth, Setup and Mail services",
    stack: ["TypeScript", "Hono", "Cloudflare Workers", "Node.js", "PostgreSQL", "Drizzle", "Redis", "Queues", "R2", "Vitest"],
    url: "https://kyrier-website.kyrier-dev.workers.dev",
    summary:
      "An email platform for serious senders: people connect the accounts they have and run all of it from one app. I build the services behind it: signing people in, connecting their accounts, syncing their mail and guiding them through setup.",
    builtTitle: "What I built",
    built: [
      { title: "The Setup service, end to end", text: "Onboarding state and an event pipeline with retries, contract-tested against its OpenAPI specification so the code and the documentation cannot drift apart." },
      { title: "The Mail service", text: "Connecting accounts by OAuth and by password, then syncing and sending across five kinds of provider, with slow work moved onto queues and made safe to run twice." },
      { title: "Sign-in hardening", text: "Bound the OAuth hand-off to the browser that started it, added bot protection on sign-up, and fixed sign-out so a session truly ends." },
      { title: "One codebase, two runtimes", text: "Every service runs on Cloudflare Workers at the edge and on Node in Docker from the same code, so the product is never tied to one platform." },
    ],
    hard: [
      { title: "Five providers, one model", text: "Gmail, Outlook, Yahoo, Zoho and plain IMAP/SMTP all behave differently. The service turns them into one shape the app can trust." },
      { title: "Work that may run twice", text: "Queues deliver at least once, so every job carries an id and checks it before acting. A retry never sends or syncs twice." },
      { title: "Services that trust each other safely", text: "Mail and Setup ask Auth who a user is through a direct service binding: never a public address, never a copy of its data." },
    ],
    note: "Shared with care: no code, keys or internal addresses from Kyrier appear on this site.",
    results: [["3", "services I work on"], ["2", "runtimes from one codebase"], ["5", "kinds of email provider"], ["24/24", "live checks passed when Setup launched"]],
  },
  {
    slug: "world-book",
    name: "The World Book",
    year: "2026",
    status: "Live",
    line: "A 631-page engineering field guide I wrote, with its own reader for the web.",
    role: "Author, architecture and build",
    stack: ["Node.js", "Python", "PDF.js", "PyMuPDF", "Cloudflare Workers"],
    url: "https://worldbook.josephokafor.workers.dev",
    summary:
      "448 checks across 22 areas of building software, from Git and processes to queues and memory, each explained in seven steps. 330 of them were proven by running the tool live; the rest are marked as documentation or as rules. It ships as a linked PDF and as a fast reader on the web.",
    builtTitle: "What I built",
    built: [
      { title: "448 checks, 330 proven live", text: "Each check is explained the same seven ways. Where a tool can be run, it was run on a real machine and its real output went in; the rest are clearly marked as documentation or rules." },
      { title: "A build that refuses mistakes", text: "The book is generated from data by a Node build with gates: every cross-reference must resolve and every code line must fit the printed page, or the build stops." },
      { title: "1,846 links added to a finished PDF", text: "Links were placed by matching the text of the exported PDF, then all 631 pages were rendered again and proved pixel-identical to the original." },
      { title: "A reader for the web", text: "A static app on PDF.js with back and forward, a contents panel and full-text search, served from Cloudflare's edge." },
    ],
    hard: [
      { title: "Too big for Google Docs", text: "Google's own scripting service timed out reading a 600-page document, so the linking moved to the PDF stage, where size is no limit." },
      { title: "Never move a pixel", text: "Links are invisible areas over the existing text. Every page was rendered before and after and compared." },
      { title: "Search that stays put", text: "The browser's find only sees drawn pages, so the reader searches the whole book itself and stops following matches the moment you jump elsewhere." },
    ],
    note: "The reader opens by request: tell me who you are and why you would like to read it, and I approve access.",
    results: [["448", "checks across 22 areas"], ["330", "proven by running them live"], ["1,846", "internal links added"], ["631/631", "pages pixel-identical after linking"]],
  },
  {
    slug: "fransunisoft",
    name: "Fransunisoft",
    year: "2025",
    status: "Live",
    line: "The website of Fransunisoft, an AI venture and talent studio helping African organisations adopt AI.",
    role: "Website build in Next.js",
    stack: ["Next.js", "React", "Framer Motion", "Vercel"],
    url: "https://fransunisoft.com",
    summary:
      "Fransunisoft helps African organisations transform with AI: strategy, workforce training, technology and venture building. The website presents the studio, its FSX ecosystem, Root Builders and the Claude Accelerator, and books AI sessions.",
    builtTitle: "What the site does",
    built: [
      { title: "A clear first screen", text: "What the studio does in one line, with two actions: book an AI session or explore the ecosystem." },
      { title: "Every programme its own page", text: "About, the FSX ecosystem, Root Builders, the Claude Accelerator and contact." },
      { title: "Motion with purpose", text: "Framer Motion for the hero slides and section entrances." },
    ],
    hard: [
      { title: "One site, many programmes", text: "Several offers had to read as one company, with one navigation and one call to action." },
    ],
  },
  {
    slug: "movieverse",
    name: "MovieVerse",
    year: "2026",
    status: "Live",
    line: "Global cinema search, same-day release drops, direct watch links in 25 countries, and personal release alerts on one dual-runtime stack.",
    role: "Product, architecture, frontend and backend",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Hono", "Zod", "Cloudflare Workers", "D1 (SQLite)", "Node.js", "Vitest", "Playwright"],
    url: "https://movieverse.josephokafor.workers.dev",
    summary:
      "People search any film in TMDB's worldwide catalogue, see what dropped today in any of 25 cinema markets and 15 languages, open a film directly on Netflix, Prime Video, Showmax, Apple TV or the local cinema, and get notified when a watchlisted or followed film releases — alongside a half-star diary, explainable taste recommendations, and SHA-256 sealed ranked lists. One TypeScript codebase runs on Cloudflare Workers with D1 and on Node with SQLite.",
    builtTitle: "What I built",
    built: [
      { title: "Global search and same-day release drops", text: "⌘K search across the worldwide catalogue with poster previews and release status, plus a live Just Dropped / Coming Soon feed filterable by 25 countries and 15 languages — with no vote-count floor, so films released today appear immediately." },
      { title: "Direct \"how to watch\" in 25 countries", text: "Every film shows subscription, free, rent/buy and cinema options per country with official provider logos, each opening the title directly on that platform, plus trailers, teasers and clips." },
      { title: "Release alerts and notification center", text: "D1-backed notification preferences, per-film Notify Me alerts, and an inbox that reconciles daily drops, watchlist releases and triggered alerts with deduplication and unread state." },
      { title: "Taste engine, diary and sealed lists", text: "Cosine-similarity recommendations with plain-language reasons, a half-star diary with formula-safe CSV export, and ranked lists carrying browser-verifiable SHA-256 seals." },
    ],
    hard: [
      { title: "No keys in the browser, no third-party IP leaks", text: "Every catalog, drops and availability query goes through the Hono gateway with two-tier stale-while-revalidate caching, and the default country comes from Cloudflare's edge header instead of external geo trackers." },
      { title: "Sessions that truly revoke, alerts users own", text: "PBKDF2-SHA256 password hashes, SHA-256 hashed server-side sessions in HttpOnly cookies, CSRF tokens on every mutation including alerts and notification settings, and ownership guards on all user data." },
    ],
    results: [
      ["12/12", "server, drops, alerts & security suites passing"],
      ["25", "countries with direct streaming & cinema links"],
      ["0", "WCAG 2.2 AA violations across routes, light & dark"],
      ["0", "API secrets exposed in browser bundles"],
    ],
  },
  {
    slug: "hospital",
    name: "Hospital Management System",
    year: "Team",
    status: "Live",
    line: "One platform for patients and clinics: book appointments, consult experts and manage care in one place.",
    role: "Team member",
    stack: ["React", "Vercel"],
    url: "https://hospital-management-app-web.vercel.app",
    summary:
      "A healthcare platform where patients book appointments, consult with experts and manage their health journey in one place. I worked on it as part of a team.",
    builtTitle: "What it does",
    built: [
      { title: "Book an appointment", text: "Patients choose a service and book from the first screen." },
      { title: "Accounts", text: "Sign up and log in to manage appointments and care." },
      { title: "Information for patients", text: "About, contact and a blog." },
    ],
    hard: [],
  },
  {
    slug: "ajo",
    name: "Ajo",
    year: "2026",
    status: "Live",
    line: "Group savings people can trust: pay through Paystack in the app, chat live with the circle, and a record every member can check.",
    role: "Product, design, frontend and backend",
    stack: ["React", "TypeScript", "Vite", "Hono", "Zod", "PostgreSQL", "Cloudflare Workers", "Durable Objects", "Hyperdrive", "Queues", "Node.js", "Redis", "BullMQ", "Paystack", "Vitest"],
    url: "https://ajo.josephokafor.workers.dev",
    summary:
      "Members of a savings circle pay a fixed share every cycle, and one member collects the whole pot. Ajo makes that safe to trust: the server sets every amount, Paystack confirms each payment in seconds, a ledger proves every naira, and the circle talks in a live chat with photos, voice notes and private messages. In English, Pidgin, Yorùbá, Igbo and Hausa.",
    builtTitle: "How it works",
    built: [
      { title: "Pay without leaving the app", text: "Paystack's checkout opens over Ajo. When it says done, the server asks Paystack directly, so the receipt appears in seconds and only Paystack's answer counts." },
      { title: "A chat that feels instant", text: "Each circle has its own live room, a Cloudflare Durable Object. A message reached the other person in 0.15 seconds in a two-person test, with typing, Seen, photos, PDFs and voice notes." },
      { title: "Turns are earned by trust", text: "Someone new starts at the back. An owner can ask that early turns go only to members with a checked identity who pay by autopay, and a swap can't get around it." },
      { title: "The ledger records it in pairs", text: "Double-entry: every movement is two entries that must balance, so the pool can be checked to the kobo." },
      { title: "The payout runs exactly once", text: "A queued job claims the cycle under a lock. A retry, or a second copy of the job, can never pay the recipient again." },
      { title: "One codebase, two runtimes", text: "The same app runs on Cloudflare Workers with Hyperdrive, Queues and Durable Objects, and on Node with Redis, BullMQ and WebSockets. The live site runs on Workers." },
    ],
    hard: [
      { title: "The amount is never trusted", text: "The server decides what each member owes. The browser only says who is paying." },
      { title: "Private stays private", text: "A live room only says that something changed, or carries a message to the two people in it. A private message can't reach the rest of the circle." },
      { title: "Tests that bite", text: "A script breaks each of 41 protections on purpose and runs the tests. Every break must make a test fail. Two did not, so I closed both holes." },
    ],
    results: [
      ["356", "server tests, all passing"],
      ["5", "languages, 1,055 lines each"],
      ["41 of 41", "deliberate breaks caught"],
      ["1,000", "payments in the load test, books balanced"],
    ],
    note: "Ajo runs in Paystack test mode and never holds anyone's money: no real money moves. A real-money launch would need a licensed payments partner.",
  },
  {
    slug: "beacon",
    name: "Beacon",
    year: "2026",
    status: "Live",
    line: "Uptime monitoring, incidents and status pages that answer the first minute of an outage, not just announce it.",
    role: "Architecture, frontend and backend",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Hono", "Zod", "PostgreSQL", "Cloudflare Workers", "Durable Objects", "Hyperdrive", "Resend", "Vitest", "Playwright"],
    url: "https://beacon-core.josephbeacon.workers.dev",
    summary:
      "Teams add the sites, APIs, TCP/TLS ports, DNS records and alert webhooks they depend on, and Beacon checks them from six global regions, as often as every 30 seconds. When something breaks it confirms the failure from a second region, answers the first minute's five questions (is it real, is it us or them, what changed, who is affected, have customers been told), pages whoever is on call until someone answers, and keeps a status history nobody can quietly rewrite.",
    builtTitle: "One outage, start to finish",
    built: [
      { title: "Checked across six regions, HTTP to raw TCP", text: "A checker in each Cloudflare region wakes every ten seconds to probe websites, multi-step APIs, DNS records, and PostgreSQL, Redis or TLS sockets, reporting the city it really ran in." },
      { title: "Confirmed before anyone is woken", text: "Three failures in a row open an incident, and only once a second region agrees — or immediately when Sentry, Grafana or GitHub Actions pushes an inbound alert webhook." },
      { title: "The five answers, at once", text: "The incident names the likely cause from the status pages of the services the monitor depends on, the change that went out just before, and who is affected, and drafts the update for customers." },
      { title: "Paged until someone answers", text: "Escalation pages whoever is on call, then the next person, on Slack, Discord, Telegram, email or a signed webhook. Each alert goes out once, and one tap on the link inside it stops the rest." },
      { title: "A history nobody can quietly rewrite", text: "Every incident, acknowledgement and update is sealed into a hash chain. The public sees what was published, over the web or RSS and Atom, and anyone's browser can check the whole chain." },
      { title: "Monitors as code and SRE error budgets", text: "Import checks from a curl command or an OpenAPI specification, assert JSON paths and headers, sync rotas into Google or Apple Calendar, and track 30-day Google SRE error-budget burn rates." },
    ],
    hard: [
      { title: "No requests into private networks", text: "Users hand Beacon URLs and TCP hosts to probe, so private and internal addresses are refused before opening any HTTP request or socket, and checked again on every redirect." },
      { title: "Public, but not exposed", text: "Each sealed entry has a public part and a private part committed by a salted hash. Customers verify the whole history without seeing monitor names, errors or people." },
      { title: "Honest about where it checks from", text: "Cloudflare decides where each checker runs: the region called Africa runs in Paris today. Beacon records the real city of every check and never claims one it didn't use." },
      { title: "A free plan, nothing weakened", text: "Hashing a password takes longer than a free Cloudflare request may run, so it happens in a Durable Object, which may. The protection is exactly as strong." },
    ],
    results: [
      ["75", "server tests, all passing"],
      ["9", "tests for the regional checkers"],
      ["6", "global regions, each naming the city it ran in"],
      ["13 s", "from a broken monitor to a confirmed incident, in the demo"],
    ],
    note: "Beacon is in early access and free to use. Checks from inside Africa, and SMS, WhatsApp and voice alerts, come next.",
  },
  {
    slug: "enuona",
    name: "Enuona",
    year: "2026",
    status: "In progress",
    line: "Security, people and money for estates: the control room, the gate, the patrol and every household on one system.",
    role: "Product, architecture and build",
    stack: ["JavaScript", "SVG", "Design tokens (W3C DTCG)", "Playwright", "Cloudflare Workers"],
    url: "https://enuona.josephokafor.workers.dev",
    summary:
      "Enuona puts a residential estate on one system: a security company watches many estates from one control room, guards check passes at the gate with or without data, and households invite visitors, pay dues and power, and raise an alarm that keeps calling, one person after another, until someone answers. Ẹnu ọ̀nà is Yorùbá for the doorway of a compound.",
    builtTitle: "What exists today",
    built: [
      { title: "Every surface on one live estate", text: "Seven surfaces on their own platforms, linked by an instant surface dock: Command for the control room, a 6-pillar Admin console for the estate office, Gate on an offline-capable tablet, Patrol on an NFC phone, the resident app on iPhone and Android, a visitor pass with an Adire doorway band, and WhatsApp or USSD for people without data." },
      { title: "Alarms handled the way control rooms handle them", text: "Four priorities coded by colour, shape, number and word. An alarm blinks until someone acknowledges it, one operator owns it at a time, low-priority alarms can be shelved only with a reason and a time limit, and Resolve unlocks only when every step of the written response is done." },
      { title: "A design specification with W3C tokens", text: "A 52-page specification with 45 numbered rules traced to published standards (ISA-18.2, EEMUA 191, WCAG 2.2, NDPA 2023), a 59-point readiness scorecard, and W3C design tokens compiled directly into CSS variables." },
      { title: "Adaptive across desktop, tablet and phone", text: "Each surface runs in light and dark with window size classes: a collapsible 6-pillar sidebar on desktop, an automatic icon rail on tablet, and a 5-tab persistent bottom bar on phone." },
    ],
    hard: [
      { title: "Honest about what is proven", text: "Automated checks cover contrast and target sizes on every screen, and every flow end to end. No usability test with real guards or residents has run yet, and the specification says so on its first page." },
      { title: "Works without data", text: "The gate keeps checking passes with the internet off, and people without data use USSD or WhatsApp. In the prototype these are whole journeys, not fallbacks." },
      { title: "Private by default", text: "A guard sees a visitor's name and the house, never a resident's phone number. The specification follows the Nigeria Data Protection Act 2023." },
    ],
    note: "In progress. The prototype runs on sample data and no estate uses it yet; the services behind it are being built next.",
    results: [
      ["7", "surfaces, each on its own platform"],
      ["45", "numbered rules, each traced to a standard"],
      ["23", "screens checked for contrast, in light and dark"],
      ["59", "criteria in the readiness scorecard"],
    ],
  },
];

export const experience = [
  { period: "Now", current: true, role: "Engineer, remote", company: "Oneway", url: "https://tryoneway.com", text: "Working remotely with Oneway on its AI-powered inventory and self-checkout suite for supermarkets and restaurants." },
  { period: "2026 — Now", current: true, role: "Backend Engineer", company: "Yuniq Technologies", work: "kyrier", text: "Building the backend of Kyrier, a unified email platform for Gmail, Outlook, Yahoo, Zoho and IMAP/SMTP.", points: [
    "Built the Setup and Mail services across five provider protocols with idempotent background queues; 24 of 24 live checks passed at launch.",
    "Hardened OAuth browser binding, Cloudflare Turnstile sign-up protection and end-to-end session revocation.",
    "Run all services on Cloudflare Workers and on Node in Docker from one TypeScript codebase over direct service bindings.",
  ] },
  { period: "2024 — 2025", role: "Full-stack Engineer", company: "Chemical and Allied Products Plc (CAP)", text: "Web applications for the Lagos-based maker of Dulux paints, from the interface to the database.", points: [
    "Built responsive web applications from frontend interfaces to backend APIs and relational databases.",
    "Delivered accessible, cross-browser user interfaces aligned with WCAG and technical SEO standards.",
  ] },
  { period: "2022 — 2024", role: "Software Engineer", company: "Vivvaa Solutions", url: "https://vivvaa.com.ng", text: "A Lagos software agency building websites, mobile apps and financial products for clients.", points: [
    "Built Django and Node.js REST APIs for authentication, scan-to-pay, inventory and point-of-sale integrations.",
    "Cut page load times by 30% by tuning database queries, backend performance and frontend delivery.",
  ] },
] as { period: string; current?: boolean; role: string; company: string; text: string; work?: string; points?: string[]; url?: string; todo?: boolean }[];

export const education = [
  { name: "University of Nigeria, Nsukka", text: "B.Eng. Electronic Engineering · 2022" },
  { name: "ALX", text: "Software Engineering Program · 2022 — 2023" },
  { name: "3MTT (3 Million Technical Talent)", text: "Software Development · 2024" },
  { name: "PLP Academy (Power Learn Project)", text: "MERN Stack and Python Engineering · 2025" },
];

export const capabilities: { title: string; tools: string[] }[] = [
  { title: "Languages", tools: ["TypeScript", "JavaScript", "Python", "SQL", "Go"] },
  { title: "Backend", tools: ["Node.js", "Hono", "Express", "REST", "OpenAPI", "Zod", "OAuth 2.0", "Webhooks", "NestJS", "Django"] },
  { title: "Data", tools: ["PostgreSQL", "Drizzle", "Redis", "MongoDB", "Prisma", "MySQL", "Supabase", "Neon", "Row-level security"] },
  { title: "Async and real-time", tools: ["Cloudflare Queues", "BullMQ", "Durable Objects", "Server-Sent Events", "Cron jobs"] },
  { title: "Cloud", tools: ["Cloudflare Workers", "R2", "Hyperdrive", "Docker", "Vercel", "AWS", "DigitalOcean", "Kubernetes"] },
  { title: "Delivery", tools: ["Vitest", "Playwright", "Contract tests", "Load tests", "Mutation tests", "GitHub Actions", "CI/CD", "Sentry", "SLOs and runbooks"] },
  { title: "Security", tools: ["Sessions and CSRF", "Argon2", "Role-based access", "Rate limiting", "Cloudflare Turnstile", "SSRF protection", "Content-Security-Policy", "HMAC-signed webhooks", "AES-GCM"] },
  { title: "Integrations", tools: ["Paystack", "Resend", "Gmail API", "Microsoft Graph", "IMAP and SMTP", "Slack", "Discord", "Telegram"] },
  { title: "Frontend", tools: ["React", "Next.js", "Tailwind CSS", "WCAG 2.2", "Design tokens", "Vue"] },
  { title: "Architecture", tools: ["Outbox pattern", "Idempotent jobs", "Distributed locks", "Double-entry ledgers", "Hash-chained audit logs"] },
];

export const shownHere = new Set([
  "TypeScript", "JavaScript", "Python", "SQL",
  "Node.js", "Hono", "Express", "REST", "OpenAPI", "Zod", "OAuth 2.0", "Webhooks",
  "PostgreSQL", "Drizzle", "Redis", "MongoDB",
  "Cloudflare Queues", "BullMQ", "Durable Objects", "Server-Sent Events", "Cron jobs",
  "Cloudflare Workers", "R2", "Hyperdrive", "Docker", "Vercel",
  "Vitest", "Playwright", "Contract tests", "Load tests", "Mutation tests",
  "Sessions and CSRF", "Argon2", "Role-based access", "Rate limiting", "Cloudflare Turnstile", "SSRF protection", "Content-Security-Policy", "HMAC-signed webhooks",
  "Paystack", "Resend", "Gmail API", "Microsoft Graph", "IMAP and SMTP", "Slack", "Discord", "Telegram",
  "React", "Next.js", "Tailwind CSS", "WCAG 2.2", "Design tokens",
  "Outbox pattern", "Idempotent jobs", "Distributed locks", "Double-entry ledgers", "Hash-chained audit logs",
]);

/** The original What I bring (before 29 Nov), word for word. */
export const bring: { title: string; text: string; marks: string[]; tools: string[] }[] = [
  { title: "Backend and APIs", text: "Typed APIs with clear contracts, validated at the edge of the system and safe to call twice.", marks: ["TypeScript", "Go", "Node.js", "Hono"], tools: ["TypeScript", "Go", "Node.js", "Hono", "Express", "REST", "OpenAPI", "Zod", "OAuth 2.0", "Webhooks"] },
  { title: "Data", text: "Schemas, migrations and queries that keep data true, and every user to their own rows.", marks: ["PostgreSQL", "Redis", "Drizzle", "Supabase"], tools: ["PostgreSQL", "Drizzle ORM", "Redis", "MySQL", "MongoDB", "Supabase", "Neon", "SQL"] },
  { title: "Background work", text: "Slow and scheduled work moved off the request, retried safely and run exactly once.", marks: ["Cloudflare", "Redis", "Node.js"], tools: ["Cloudflare Queues", "BullMQ", "Cron jobs", "Outbox pattern", "Idempotent jobs"] },
  { title: "Cloud and infrastructure", text: "The same code deployed to the edge or to containers, with the platform chosen per service.", marks: ["Cloudflare Workers", "Docker", "Kubernetes", "Linux"], tools: ["Cloudflare Workers", "R2", "Hyperdrive", "Docker", "Kubernetes", "Linux", "Bash"] },
  { title: "Delivery and reliability", text: "Tests on every change, deploys that can be undone in a minute, and errors seen before users report them.", marks: ["GitHub Actions", "Vitest", "Sentry"], tools: ["Git", "GitHub Actions", "Wrangler", "Vitest", "Playwright", "Contract tests", "Sentry", "Structured logs", "Health checks"] },
  { title: "Frontend and product", text: "Interfaces built in React, fast and accessible on any screen, with a say in how they look and feel.", marks: ["React", "Next.js", "Tailwind CSS"], tools: ["React", "Next.js", "Vue", "Vite", "Tailwind CSS", "shadcn/ui", "JavaScript"] },
  { title: "Security and integrations", text: "Sign-in that cannot be forged, secrets kept encrypted, and third parties connected with care.", marks: ["Cloudflare", "Gmail"], tools: ["Sessions and CSRF", "Rate limiting", "Cloudflare Turnstile", "AES-GCM", "SSRF protection", "Content-Security-Policy", "Paystack", "Gmail API", "Microsoft Graph", "IMAP / SMTP"] },
];

export const toolbox: [string, string[]][] = capabilities.map((c) => [c.title, c.tools]);
