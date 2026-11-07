// Everything the site says lives here, so an update is one edit in one file. Every line must be true.

export const person = {
  name: "Joseph Chidubem Okafor",
  first: "Joseph",
  role: "Full-stack engineer",
  city: "Lagos, Nigeria",
  years: 4,
  email: "mrchidubem8@gmail.com",
  photo: "/img/joseph.webp",
  cv: "/Joseph-Chidubem-Okafor-CV.pdf",
  site: "https://portfolio-next.josephokafor.workers.dev",
  now: "Building Kyrier at Yuniq Technologies, and working remotely with Oneway",
  links: {
    github: "https://github.com/mrchidubem",
    linkedin: "https://www.linkedin.com/in/dubicventures",
    x: "https://x.com/ChidubemOkafo17",
  },
};

export type Project = {
  slug: "kyrier" | "world-book" | "fransunisoft" | "movieverse" | "hospital" | "ajo" | "beacon";
  name: string;
  year: string;
  status: "At work" | "Live" | "In progress";
  line: string; // one sentence for the work list
  role: string;
  stack: string[];
  url?: string;
  summary: string; // the opening of the case page
  builtTitle: string;
  built: { title: string; text: string }[];
  hard: { title: string; text: string }[];
  note?: string;
  results?: [string, string][]; // true numbers only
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
    line: "A movie discovery app: trending films, search, trailers, favourites and reviews, with accounts.",
    role: "Full-stack: React frontend and Node API",
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT"],
    url: "https://dubicventures-movie-discovery-app.vercel.app",
    summary:
      "People browse trending films, search by title, open a film for its story, cast and trailer, and keep favourites and reviews once they sign in. It runs as a React app on Vercel with a Node and Express API over MongoDB.",
    builtTitle: "What it does",
    built: [
      { title: "Discover and search", text: "Trending films and new releases on the home page, and search by title." },
      { title: "A page for every film", text: "Story, cast, trailer and reviews in one place." },
      { title: "Accounts", text: "Register and sign in with JSON Web Tokens; favourites, reviews and a profile belong to each user." },
      { title: "Any screen, either theme", text: "Built for phone, tablet and desktop, with light and dark mode." },
    ],
    hard: [
      { title: "Two parts, one product", text: "The React client and the Express API live in one repository and are deployed separately." },
    ],
    note: "An earlier project, live as it is today. A rebuild to the standard of my recent work is planned.",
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
    line: "Group savings you can check: fixed contributions, a book every member can read, and a pot that pays out exactly once.",
    role: "Architecture, frontend and backend",
    stack: ["React", "TypeScript", "Vite", "Hono", "Zod", "PostgreSQL", "Cloudflare Workers", "Hyperdrive", "Queues", "Node.js", "Redis", "BullMQ", "Paystack", "Vitest", "Playwright"],
    url: "https://ajo.josephokafor.workers.dev",
    summary:
      "Members of a group pay a fixed share every cycle and one member receives the whole pot. Trust in a savings circle breaks when nobody can prove who paid, so Ajo keeps a ledger where every naira in and out can be proven, in English, Pidgin, Yorùbá, Igbo and Hausa.",
    builtTitle: "How it works",
    built: [
      { title: "A member pays their share", text: "By card through Paystack, or in cash. The amount comes from the server, never from the browser, so nobody can pay ₦1 and be marked as paid." },
      { title: "Cash counts only when the other side agrees", text: "The person who records cash can never confirm it. Nothing enters the book until the other side says yes." },
      { title: "The ledger records it in pairs", text: "Double-entry: every movement is two entries that must balance, so the pool can be checked to the kobo." },
      { title: "The payout runs exactly once", text: "A queued job claims the cycle under a lock. A retry, or a second copy of the job, can never pay the recipient again." },
      { title: "One codebase, two runtimes", text: "The same app runs on Cloudflare Workers with Hyperdrive and Queues, and on Node with Redis and BullMQ. The live site runs on Workers." },
    ],
    hard: [
      { title: "The amount is never trusted", text: "The server decides what each member owes. The browser only says who is paying." },
      { title: "Webhooks arrive twice", text: "Each Paystack event is stored by its id before it is applied, so a second delivery does nothing." },
      { title: "Tests that bite", text: "A script breaks each of 41 protections on purpose and runs the tests. Every break must make a test fail. Two did not, so I closed both holes." },
    ],
    results: [
      ["317", "server tests"],
      ["87", "browser tests, on Workers and on Node"],
      ["41 of 41", "deliberate breaks caught"],
      ["1,000", "payments in the load test, books balanced"],
    ],
    note: "Ajo runs in Paystack test mode and never holds anyone's money: no real money moves. A real-money launch would need a licensed payments partner.",
  },
  {
    slug: "beacon",
    name: "Beacon",
    year: "2026",
    status: "In progress",
    line: "Uptime monitoring and public status pages, with alerts that are sent once and only once.",
    role: "Architecture, frontend and backend",
    stack: ["React", "TypeScript", "Hono", "PostgreSQL", "Redis", "BullMQ"],
    summary:
      "Teams add the sites and APIs they depend on. Beacon checks them on a schedule, opens an incident when one goes down, alerts the right people once, and keeps a public status page their users can trust.",
    builtTitle: "One outage, start to finish",
    built: [
      { title: "A scheduled check", text: "GET https://shop.example/health with a 10-second timeout." },
      { title: "Three failures open an incident", text: "Each result is stored. On the third failure in a row, the incident and an outbox entry are written in one transaction." },
      { title: "The alert goes out once", text: "A worker reads the outbox, sends the email and a signed webhook, records each delivery and retries failures with backoff." },
      { title: "Two passes close it", text: "The incident resolves, a recovery message goes out and the status page history updates." },
    ],
    hard: [
      { title: "No requests into private networks", text: "Users give Beacon URLs to fetch, so private and loopback addresses are refused, checked again after DNS resolves and on every redirect." },
      { title: "Secrets stay secret", text: "Each webhook is signed with the customer's secret, stored encrypted with AES-GCM, never in plain text." },
      { title: "One team never sees another", text: "Every query carries the organisation, and a test proves one organisation cannot read another's data." },
    ],
  },
];

// `todo: true` entries are not published: they wait for the exact dates and details.
export const experience = [
  { period: "Now", role: "Engineer, remote", company: "Oneway", url: "https://tryoneway.com", text: "Working remotely with Oneway on its AI-powered inventory and self-checkout suite for supermarkets and restaurants." },
  { period: "2026 — Now", role: "Backend Engineer", company: "Yuniq Technologies", text: "Building the backend of Kyrier, an email platform for serious senders: the Setup service end to end, the Mail service and sign-in hardening, on Cloudflare Workers and Node from one codebase." },
  { period: "2024 — 2025", role: "Full-stack Engineer", company: "Chemical and Allied Products Plc (CAP)", text: "Full-stack development of web applications, from the interface to the database, for the Lagos-based maker of Dulux paints." },
  { period: "2022 — 2024", role: "Software Engineer", company: "Vivvaa Solutions", url: "https://vivvaa.com.ng", text: "Software and business solutions for clients of this Lagos agency, from websites to mobile apps." },
] as { period: string; role: string; company: string; text: string; url?: string; todo?: boolean }[];

export const education = [
  { name: "University of Nigeria, Nsukka", text: "B.Eng. Electronic Engineering · 2018" },
  { name: "ALX Software Engineering", text: "C and memory, Python, Linux, system engineering and DevOps" },
  { name: "PLP Academy (Power Learn Project)", text: "Full-stack software development" },
];

// What I do in each area, said plainly, with the tools as the evidence. `marks` are the logos shown on the card.
export const capabilities: { title: string; text: string; marks: string[]; tools: string[] }[] = [
  { title: "Backend and APIs", text: "Typed APIs with clear contracts, validated at the edge of the system and safe to call twice.", marks: ["TypeScript", "Go", "Node.js", "Hono"], tools: ["TypeScript", "Go", "Node.js", "Hono", "Express", "REST", "OpenAPI", "Zod", "OAuth 2.0", "Webhooks"] },
  { title: "Data", text: "Schemas, migrations and queries that keep data true, and every user to their own rows.", marks: ["PostgreSQL", "Redis", "Drizzle", "Supabase"], tools: ["PostgreSQL", "Drizzle ORM", "Redis", "MySQL", "MongoDB", "Supabase", "Neon", "SQL"] },
  { title: "Background work", text: "Slow and scheduled work moved off the request, retried safely and run exactly once.", marks: ["Cloudflare", "Redis", "Node.js"], tools: ["Cloudflare Queues", "BullMQ", "Cron jobs", "Outbox pattern", "Idempotent jobs"] },
  { title: "Cloud and infrastructure", text: "The same code deployed to the edge or to containers, with the platform chosen per service.", marks: ["Cloudflare Workers", "Docker", "Kubernetes", "Linux"], tools: ["Cloudflare Workers", "R2", "Hyperdrive", "Docker", "Kubernetes", "Linux", "Bash"] },
  { title: "Delivery and reliability", text: "Tests on every change, deploys that can be undone in a minute, and errors seen before users report them.", marks: ["GitHub Actions", "Vitest", "Sentry"], tools: ["Git", "GitHub Actions", "Wrangler", "Vitest", "Playwright", "Contract tests", "Sentry", "Structured logs", "Health checks"] },
  { title: "Frontend and product", text: "Interfaces built in React, fast and accessible on any screen, with a say in how they look and feel.", marks: ["React", "Next.js", "Tailwind CSS"], tools: ["React", "Next.js", "Vue", "Vite", "Tailwind CSS", "shadcn/ui", "JavaScript"] },
  { title: "Security and integrations", text: "Sign-in that cannot be forged, secrets kept encrypted, and third parties connected with care.", marks: ["Cloudflare", "Gmail"], tools: ["Sessions and CSRF", "Rate limiting", "Cloudflare Turnstile", "AES-GCM", "SSRF protection", "Content-Security-Policy", "Paystack", "Gmail API", "Microsoft Graph", "IMAP / SMTP"] },
];

// the CV lists the same tools, one line per area
export const toolbox: [string, string[]][] = capabilities.map((c) => [c.title, c.tools]);
