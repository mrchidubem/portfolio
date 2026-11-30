import type { ReactNode } from "react";
import { Link } from "react-router";
import { bring, education, experience, person, type Project, projects } from "../data";
import { AreaIcon, Mark, TechMark } from "../components/icons";
import { Crossfade, Img, SCREENS, Showcase } from "../components/showcase";
import { Arrow, Container } from "../components/ui";

const project = (slug: Project["slug"]) => projects.find((p) => p.slug === slug)!;

const FEATURED: Project["slug"][] = ["ajo", "kyrier", "beacon", "enuona", "world-book"];
const MORE: Project["slug"][] = ["fransunisoft", "movieverse", "hospital"];

const ABOUT_PILLARS: {
  label: string;
  icon: string;
  title: string;
  text: string;
  telemetry: string;
}[] = [
  {
    label: "01 · OWNERSHIP",
    icon: "Data",
    title: "Database to screen",
    text: "End-to-end execution from PostgreSQL schemas, queues and Durable Objects to the React interface, design tokens and WCAG 2.2 accessibility.",
    telemetry: "PostgreSQL & Queues → React 19 & WCAG 2.2 AA",
  },
  {
    label: "02 · PORTABILITY",
    icon: "Cloud",
    title: "One codebase, two runtimes",
    text: "Services written once in TypeScript to run at the Cloudflare edge and on Node.js in Docker without rewriting business logic.",
    telemetry: "Cloudflare Workers Edge ↔ Node.js Containers",
  },
  {
    label: "03 · EVIDENCE",
    icon: "Security",
    title: "Proven before launch",
    text: "OpenAPI contract gates, fault-injection mutation suites and concurrency load harnesses that verify invariants before code ships.",
    telemetry: "356 Server Tests · 41/41 Faults Caught · 0 Drift",
  },
];

const CAREER_METRICS: Record<string, string[]> = {
  Oneway: ["AI Retail & Self-Checkout", "Remote Engineering"],
  "Yuniq Technologies": ["3 Core Services", "2 Runtimes", "24/24 Launch Checks"],
  "Chemical and Allied Products Plc (CAP)": ["Enterprise Web Platforms", "WCAG & SEO Architecture"],
  "Vivvaa Solutions": ["-30% Page Load Latency", "Fintech & POS REST APIs"],
};

const EDU_BADGE: Record<string, string> = {
  "University of Nigeria, Nsukka": "B.Eng. Degree",
  ALX: "12-Month Fellowship",
  "3MTT (3 Million Technical Talent)": "Federal Fellowship",
  "PLP Academy (Power Learn Project)": "Full-Stack Track",
};

const OG_LOGO: Record<string, string> = {
  Oneway: "oneway.png",
  "Yuniq Technologies": "yuniq.svg",
  "Chemical and Allied Products Plc (CAP)": "cap.png",
  "Vivvaa Solutions": "vivvaa.png",
  "University of Nigeria, Nsukka": "unn.png",
  ALX: "alx.png",
  "3MTT (3 Million Technical Talent)": "3mtt.png",
  "PLP Academy (Power Learn Project)": "plp.png",
};

function BrandLogo({ name, size = "md" }: { name: string; size?: "md" | "sm" }) {
  const cls = size === "sm" ? "brand-logo brand-logo-sm" : "brand-logo";
  if (OG_LOGO[name]) {
    return (
      <span className={cls}>
        <img src={`/img/logos/${OG_LOGO[name]}`} alt="" width={40} height={40} loading="lazy" />
      </span>
    );
  }
  const abbr = name
    .replace(/\(.*\)/, "")
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 4)
    .toUpperCase();
  return (
    <span aria-hidden className={`${cls} brand-logo-text`}>
      {abbr}
    </span>
  );
}

function Section({
  id,
  nav,
  eyebrow,
  title,
  sub,
  action,
  children,
}: {
  id: string;
  nav?: string;
  eyebrow?: string;
  title: string;
  sub?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} data-nav-section={nav} className="sec">
      <Container>
        <header className={`sec-head ${action ? "sec-head-split" : ""}`}>
          <div>
            {eyebrow && <p className="sec-eyebrow">{eyebrow}</p>}
            <h2>{title}</h2>
            {sub && <p>{sub}</p>}
          </div>
          {action && <div className="sec-action">{action}</div>}
        </header>
        {children}
      </Container>
    </section>
  );
}

function StatusDot({ status }: { status: Project["status"] }) {
  return (
    <span className={`status ${status === "Live" ? "live" : status === "At work" ? "work" : "soon"}`}>
      <span aria-hidden />
      {status === "At work" ? "At work" : status}
    </span>
  );
}

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section id="top" className="hero2" data-nav-section="top">
        <Container>
          <div className="hero2-grid">
            <div className="hero2-copy">
              <div className="hero2-kicker">
                <span aria-hidden className="hero2-dot" />
                <span>Full-Stack &amp; Systems Engineer · Lagos</span>
              </div>
              <h1 className="hero2-title">I build software people trust with their money and their work.</h1>
              <p className="hero2-lede">
                {person.years}+ years shipping payments, real-time apps and the backends behind them, from the database to
                the screen. Building Kyrier at Yuniq Technologies and working remotely with Oneway.
              </p>
              <div className="hero2-actions">
                <a href="#work" className="btn">
                  See selected work <Arrow down />
                </a>
                <a href={person.cv} download className="btn btn-line">
                  Download CV
                </a>
                <button type="button" data-copy={person.email} className="btn btn-line">
                  <span data-copy-label>Copy email</span>
                </button>
              </div>
            </div>
            <Crossfade
              items={(["ajo", "kyrier", "beacon", "enuona"] as const).map((slug) => ({
                url: project(slug).url,
                screens: SCREENS[slug]!,
              }))}
            />
          </div>
          <dl className="facts">
            {(
              [
                ["01 · EXPERIENCE", `${person.years}+ years`, "building production software"],
                ["02 · SHIPPED", String(projects.filter((p) => p.status === "Live").length), "live products on this page"],
                ["03 · VERIFICATION", "356", "automated server tests on Ajo"],
                ["04 · RUNTIMES", "2", "edge & container from one codebase"],
              ] as const
            ).map(([tag, n, label]) => (
              <div key={tag} className="fact-cell">
                <dt className="fact-tag">{tag}</dt>
                <dd className="fact-body">
                  <strong className="fact-val">{n}</strong>
                  <span className="fact-label">{label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ---------- Selected work ---------- */}
      <Section
        id="work"
        nav="work"
        eyebrow="01 · Selected Systems"
        title="Selected work"
        sub="Products I designed and built end to end. Every screen below is the live product."
      >
        <div className="work-list">
          {FEATURED.map((slug, i) => {
            const p = project(slug);
            const screens = SCREENS[slug]!;
            return (
              <article key={slug} id={slug} className={`work-card ${i % 2 ? "flip" : ""}`}>
                <div className="work-copy">
                  <div className="work-meta">
                    <StatusDot status={p.status} />
                    <span className="work-year">{p.year}</span>
                    <span className="work-role-tag">{p.role}</span>
                  </div>
                  <h3>{p.name}</h3>
                  <p className="work-line">{p.line}</p>
                  {p.results && (
                    <dl className="work-results">
                      {p.results.slice(0, 3).map(([n, label]) => (
                        <div key={label}>
                          <dt>{n}</dt>
                          <dd>{label}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <ul className="work-tags" aria-label={`${p.name} technology stack`}>
                    {p.stack.slice(0, 6).map((t) => (
                      <li key={t} className="tech-chip">
                        <TechMark name={t} size={12} />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="work-actions">
                    <Link to={`/work/${slug}`} className="btn btn-sm">
                      Case study <Arrow />
                    </Link>
                    {p.url && (
                      <a
                        href={slug === "ajo" ? `${p.url}/demo` : p.url}
                        target="_blank"
                        rel="noopener"
                        className="btn btn-line btn-sm"
                      >
                        {slug === "ajo" ? "Try the demo" : slug === "kyrier" ? "Visit Kyrier" : "Open live app"}{" "}
                        <Arrow out />
                      </a>
                    )}
                  </div>
                </div>
                <Showcase url={p.url} screens={screens} />
              </article>
            );
          })}
        </div>

        <div className="more-head">
          <div>
            <p className="sec-eyebrow">Earlier &amp; Client Builds</p>
            <h3 className="more-title">More work</h3>
          </div>
          <p className="more-sub">Venture studios, consumer discovery apps and healthcare platforms.</p>
        </div>
        <div className="more-grid">
          {MORE.map((slug) => {
            const p = project(slug);
            const shot = SCREENS[slug]!;
            return (
              <Link key={slug} to={`/work/${slug}`} className="more-card">
                <div className="more-shot">
                  <Img src={shot.desk.light} alt={shot.alt} w={shot.desk.w} h={shot.desk.h} />
                </div>
                <div className="more-body">
                  <div className="work-meta">
                    <StatusDot status={p.status} />
                    <span className="work-year">{p.year}</span>
                  </div>
                  <h4>{p.name}</h4>
                  <p>{p.line}</p>
                  <span className="more-link">
                    Read case study <Arrow />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* ---------- About (Keeping the exact approved 2-column shape, elevating interior architectural craft) ---------- */}
      <Section
        id="about"
        nav="about"
        eyebrow="02 · Engineering Profile"
        title="When something breaks, I find the first step that failed."
        sub="Trained in electronic engineering and systems architecture, focused on software that handles money, identity and high-volume state cleanly."
      >
        <div className="about-shell">
          <aside className="about-card">
            <div className="about-card-bar">
              <span className="about-sys-id">SYS · JCO-01</span>
              <span className="about-sys-live">
                <span aria-hidden />
                ACTIVE · UTC+1
              </span>
            </div>
            <div className="about-person">
              <div className="about-portrait-wrap">
                <img
                  src={person.photo}
                  width={460}
                  height={460}
                  loading="lazy"
                  decoding="async"
                  alt={`Portrait of ${person.name}`}
                  className="about-portrait"
                />
                <span className="about-portrait-badge">Lagos, Nigeria</span>
              </div>
              <div className="about-id">
                <strong>{person.name}</strong>
                <span>{person.role}</span>
              </div>
            </div>
            <dl className="about-specs">
              <div>
                <dt>Base</dt>
                <dd>{person.city} · Remote</dd>
              </div>
              <div>
                <dt>Current</dt>
                <dd>Yuniq Technologies &amp; Oneway</dd>
              </div>
              <div>
                <dt>Degree</dt>
                <dd>B.Eng. Electronic Engineering</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>Payments, Queues &amp; Edge APIs</dd>
              </div>
            </dl>
          </aside>

          <div className="about-main">
            <div className="about-prose">
              <div className="about-prose-bar">
                <span>ENGINEERING DOSSIER · BACKGROUND &amp; POSTURE</span>
                <span>{person.years}+ YRS · 6 LIVE SYSTEMS</span>
              </div>

              <p className="about-lead">
                I engineer backend services and full-stack products where correctness cannot be faked — double-entry money
                movement, multi-provider mail sync, and real-time incident systems.
              </p>

              <div className="about-cols">
                <div className="about-col">
                  <span className="about-col-label">01 · Foundation &amp; Fellowships</span>
                  <p>
                    I'm <strong>Joseph Chidubem Okafor</strong>. I studied Electronic Engineering (B.Eng.) at the{" "}
                    <strong>University of Nigeria, Nsukka</strong>, then trained in software systems at{" "}
                    <strong>ALX</strong>, the Federal Government's <strong>3MTT</strong> technical fellowship, and{" "}
                    <strong>PLP Academy</strong>.
                  </p>
                </div>
                <div className="about-col">
                  <span className="about-col-label">02 · Production Systems</span>
                  <p>
                    I built fintech, scan-to-pay and POS APIs for clients at <strong>Vivvaa Solutions</strong> and
                    enterprise web applications at <strong>Chemical and Allied Products Plc (CAP)</strong>. Today I build
                    the core backend of <strong>Kyrier</strong> at <strong>Yuniq Technologies</strong> and work remotely
                    with <strong>Oneway</strong>.
                  </p>
                </div>
              </div>

              <div className="about-prose-foot">
                <span className="about-stack-summary">
                  <strong>Core Stack:</strong> TypeScript · Node.js · Hono · PostgreSQL · Redis · Cloudflare Workers · React
                </span>
                <Link to="/resume" className="about-cv-link">
                  Full interactive dossier <Arrow />
                </Link>
              </div>
            </div>

            <div className="about-pillars">
              {ABOUT_PILLARS.map((item) => (
                <div key={item.title} className="about-pillar">
                  <div className="about-pillar-top">
                    <span className="about-pillar-tag">{item.label}</span>
                    <span className="about-pillar-icon" aria-hidden>
                      <AreaIcon title={item.icon} className="size-[15px]" />
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <div className="about-pillar-foot">{item.telemetry}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ---------- How I keep it true (Visual Architecture Schematics & Live Telemetry Diagrams) ---------- */}
      <Section
        id="method"
        nav="about"
        eyebrow="03 · Architecture & Verification"
        title="How I keep it true"
        sub="Four production invariants behind the systems above — with the exact server pipeline, lock gate, fault-injection matrix and verification split that keep them honest."
      >
        <ol className="method-grid">
          {/* Invariant 01: Server-Authoritative Double-Entry Ledger */}
          <li className="method-card">
            <div className="method-top">
              <span className="method-code">INVARIANT 01 · LEDGER INTEGRITY</span>
              <span className="method-domain">Ajo · Payments &amp; Double-Entry</span>
            </div>

            <div className="method-schematic" aria-hidden>
              <div className="schem-head">
                <span>PIPELINE · SERVER-VERIFIED KOBO LEDGER</span>
                <span className="schem-badge schem-ok">Σ = 0.00 KOBO</span>
              </div>
              <div className="schem-flow">
                <span className="schem-node">Browser: who pays</span>
                <span className="schem-arr">→</span>
                <span className="schem-node">Paystack HMAC 200</span>
                <span className="schem-arr">→</span>
                <span className="schem-node schem-node-hi">Paired SQL Commit</span>
              </div>
              <div className="schem-ledger">
                <div className="schem-row">
                  <span>DR · member_contribution_acct</span>
                  <span className="schem-neg">-₦10,000.00</span>
                </div>
                <div className="schem-row">
                  <span>CR · circle_escrow_pot_acct</span>
                  <span className="schem-pos">+₦10,000.00</span>
                </div>
              </div>
            </div>

            <h3>Never trust the browser.</h3>
            <p className="method-text">
              The server computes what each member owes from the circle contract and verifies every webhook directly with
              Paystack before writing two balanced ledger entries. The browser only says who is paying, so nobody can post
              ₦1 and be marked paid.
            </p>
            <div className="method-foot">
              <span className="method-proof">1,000 concurrent load-test payments · Books balanced to the kobo</span>
              <Link to="/work/ajo" className="method-link">
                Ajo architecture <Arrow />
              </Link>
            </div>
          </li>

          {/* Invariant 02: Idempotent Queue & Webhook Execution */}
          <li className="method-card">
            <div className="method-top">
              <span className="method-code">INVARIANT 02 · IDEMPOTENCY LOCK</span>
              <span className="method-domain">Kyrier &amp; Ajo · Queues</span>
            </div>

            <div className="method-schematic" aria-hidden>
              <div className="schem-head">
                <span>TRACE · KEY: job_cycle_04_disburse</span>
                <span className="schem-badge schem-ok">1 EXECUTED · 2 REFUSED</span>
              </div>
              <div className="schem-traces">
                <div className="schem-trace schem-trace-ok">
                  <span className="schem-time">01.012s</span>
                  <span className="schem-msg">Delivery #1 · Lock acquired</span>
                  <span className="schem-tag-ok">200 DISBURSED 1×</span>
                </div>
                <div className="schem-trace">
                  <span className="schem-time">01.015s</span>
                  <span className="schem-msg">Webhook retry #2 · Key exists</span>
                  <span className="schem-tag-skip">DEDUPLICATED</span>
                </div>
                <div className="schem-trace">
                  <span className="schem-time">01.019s</span>
                  <span className="schem-msg">Queue redelivery #3 · Key exists</span>
                  <span className="schem-tag-skip">DEDUPLICATED</span>
                </div>
              </div>
            </div>

            <h3>Assume it runs twice.</h3>
            <p className="method-text">
              Cloudflare Queues and BullMQ deliver at least once, and webhooks arrive twice. Every background job claims
              its idempotency key under a database lock before acting, so a retry never sends an email or pays a
              recipient a second time.
            </p>
            <div className="method-foot">
              <span className="method-proof">At-least-once queues · Deterministic locks on Edge &amp; Node.js</span>
              <Link to="/work/kyrier" className="method-link">
                Kyrier architecture <Arrow />
              </Link>
            </div>
          </li>

          {/* Invariant 03: Automated Fault-Injection Mutation Harness */}
          <li className="method-card">
            <div className="method-top">
              <span className="method-code">INVARIANT 03 · FAULT INJECTION</span>
              <span className="method-domain">Ajo · Mutation Test Harness</span>
            </div>

            <div className="method-schematic" aria-hidden>
              <div className="schem-head">
                <span>SABOTEUR HARNESS · 41 DELIBERATE BREAKS</span>
                <span className="schem-badge schem-ok">41 / 41 KILLED</span>
              </div>
              <div className="schem-bars">
                <div className="schem-bar-row">
                  <span>Auth &amp; Session Guards</span>
                  <div className="schem-track"><i style={{ width: "100%" }} /></div>
                  <b>11/11</b>
                </div>
                <div className="schem-bar-row">
                  <span>Ledger &amp; Kobo Invariants</span>
                  <div className="schem-track"><i style={{ width: "100%" }} /></div>
                  <b>12/12</b>
                </div>
                <div className="schem-bar-row">
                  <span>Webhook &amp; Payout Locks</span>
                  <div className="schem-track"><i style={{ width: "100%" }} /></div>
                  <b>10/10</b>
                </div>
                <div className="schem-bar-row">
                  <span>Turn Swap &amp; KYC Rules</span>
                  <div className="schem-track"><i style={{ width: "100%" }} /></div>
                  <b>8/8</b>
                </div>
              </div>
            </div>

            <h3>Break it on purpose.</h3>
            <p className="method-text">
              Passing tests are only useful if a broken rule makes them fail. On Ajo, a script sabotages each of 41
              security and ledger protections one by one and runs the suite. Two breaks initially slipped through, so I
              closed both holes.
            </p>
            <div className="method-foot">
              <span className="method-proof">356 passing server tests · 0 surviving security mutations</span>
              <Link to="/work/ajo" className="method-link">
                Inspect test proof <Arrow />
              </Link>
            </div>
          </li>

          {/* Invariant 04: Honest Verification Split & Pixel-Identical Build Gates */}
          <li className="method-card">
            <div className="method-top">
              <span className="method-code">INVARIANT 04 · HONEST TELEMETRY</span>
              <span className="method-domain">The World Book &amp; Beacon</span>
            </div>

            <div className="method-schematic" aria-hidden>
              <div className="schem-head">
                <span>AUDIT · 448 CHECKS &amp; 631 PDF PAGES</span>
                <span className="schem-badge schem-ok">0.00% PIXEL DRIFT</span>
              </div>
              <div className="schem-split-meter">
                <div className="schem-seg-live" style={{ width: "73.7%" }}>
                  <span>330 Proven Live (73.7%)</span>
                </div>
                <div className="schem-seg-doc" style={{ width: "26.3%" }}>
                  <span>118 Rules</span>
                </div>
              </div>
              <div className="schem-ledger">
                <div className="schem-row">
                  <span>PDF Link Injection Gate (1,846 links)</span>
                  <span className="schem-pos">631 / 631 pages identical</span>
                </div>
                <div className="schem-row">
                  <span>Beacon Regional Checker Telemetry</span>
                  <span className="schem-pos">Real execution city logged</span>
                </div>
              </div>
            </div>

            <h3>Say what wasn't proven.</h3>
            <p className="method-text">
              The World Book runs 330 of its 448 checks live on a real machine and explicitly labels the 118 that are
              documentation or rules. Beacon logs the actual Cloudflare city every check ran in, never claiming a region
              it did not use.
            </p>
            <div className="method-foot">
              <span className="method-proof">1,846 PDF links verified · SHA-256 tamper-evident incident chains</span>
              <Link to="/work/world-book" className="method-link">
                World Book case study <Arrow />
              </Link>
            </div>
          </li>
        </ol>
      </Section>

      {/* ---------- What I bring (De-Cluttered Architectural Specification Matrix) ---------- */}
      <Section
        id="capabilities"
        nav="stack"
        eyebrow="04 · Capabilities & Stack"
        title="What I bring"
        sub="Backend first, full-stack when the product needs it: seven core engineering domains organized as a clean specification ledger."
      >
        <div className="spec-ledger">
          <div className="spec-header" aria-hidden>
            <span>DOMAIN &amp; CORE MARKS</span>
            <span>ARCHITECTURAL STANDARD</span>
            <span>PRODUCTION TOOLING &amp; PROTOCOLS</span>
          </div>
          <ol className="spec-list">
            {bring.map((c, i) => (
              <li key={c.title} className="spec-row">
                <div className="spec-domain">
                  <div className="spec-domain-top">
                    <span className="spec-idx">{String(i + 1).padStart(2, "0")}</span>
                    <h3>{c.title}</h3>
                  </div>
                  <div className="spec-marks" aria-hidden>
                    {c.marks.slice(0, 4).map((m) => (
                      <span key={m} className="spec-mark" title={m}>
                        <Mark name={m} size={13} hidden />
                      </span>
                    ))}
                  </div>
                </div>

                <p className="spec-thesis">{c.text}</p>

                <ul className="spec-tools" aria-label={`${c.title} technologies`}>
                  {c.tools.map((t, idx) => (
                    <li key={t} className={idx < 4 ? "spec-tool spec-tool-primary" : "spec-tool"}>
                      <TechMark name={t} size={12} />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* ---------- Where I've worked & Education ---------- */}
      <Section
        id="path"
        nav="path"
        eyebrow="05 · Experience & Credentials"
        title="Where I've worked"
        sub="Production engineering across distributed email infrastructure, AI retail, enterprise manufacturing and fintech."
        action={
          <a href={person.cv} download className="btn btn-line btn-sm">
            Download CV <Arrow down />
          </a>
        }
      >
        <ol className="career-list">
          {experience
            .filter((e) => !e.todo)
            .map((e) => {
              const metrics = CAREER_METRICS[e.company] ?? [];
              return (
                <li key={e.company} className="career-card">
                  <div className="career-meta">
                    <div className="career-brand">
                      <BrandLogo name={e.company} />
                      <div className="career-brand-copy">
                        <div className="career-when">
                          <span>{e.period}</span>
                          {e.current && <span className="career-now">Current</span>}
                        </div>
                        <h3>
                          {e.url ? (
                            <a href={e.url} target="_blank" rel="noopener" className="career-company-link">
                              {e.company} <Arrow out />
                            </a>
                          ) : (
                            e.company
                          )}
                        </h3>
                        <p className="career-role">{e.role}</p>
                      </div>
                    </div>

                    {metrics.length > 0 && (
                      <ul className="career-badges" aria-label={`${e.company} scope highlights`}>
                        {metrics.map((m) => (
                          <li key={m}>{m}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="career-body">
                    <p className="career-summary">{e.text}</p>
                    {e.points && e.points.length > 0 && (
                      <ul className="career-points">
                        {e.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    )}
                    {e.work && (
                      <div className="career-foot">
                        <Link to={`/work/${e.work}`} className="btn btn-line btn-sm">
                          Read the {project(e.work as Project["slug"]).name} case study <Arrow />
                        </Link>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
        </ol>

        <div className="edu-block">
          <div className="edu-head">
            <div>
              <p className="sec-eyebrow">Academic &amp; Technical Fellowships</p>
              <h3>Education &amp; Credentials</h3>
            </div>
            <p className="edu-sub">Electronic Engineering degree and intensive software engineering fellowships.</p>
          </div>
          <ul className="edu-grid">
            {education.map((ed) => {
              const [what, when] = ed.text.split(" · ");
              const badge = EDU_BADGE[ed.name] ?? "Credential";
              return (
                <li key={ed.name} className="edu-card">
                  <div className="edu-card-top">
                    <BrandLogo name={ed.name} size="sm" />
                    <div className="edu-badges">
                      <span className="edu-type">{badge}</span>
                      <span className="edu-when">{when}</span>
                    </div>
                  </div>
                  <div className="edu-copy">
                    <h4>{what}</h4>
                    <p>{ed.name}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      {/* ---------- Contact ---------- */}
      <section id="contact" data-nav-section="contact" className="sec">
        <Container>
          <div className="contact-card">
            <div className="contact-copy">
              <p className="contact-kicker">
                <span aria-hidden className="contact-dot" />
                <span>Open to full-time &amp; architecture roles</span>
              </p>
              <h2>Let's build something people trust.</h2>
              <p>
                Open to full-time engineering roles and high-ownership architecture projects. Email is the quickest way
                to reach me.
              </p>
            </div>
            <div className="contact-actions">
              <div className="contact-primary-row">
                <a href={`mailto:${person.email}`} className="btn">
                  {person.email}
                </a>
                <button type="button" data-copy={person.email} className="btn btn-line">
                  <span data-copy-label>Copy email</span>
                </button>
              </div>
              <div className="contact-links">
                <a href={person.links.linkedin} target="_blank" rel="noopener" className="btn btn-line btn-sm">
                  LinkedIn <Arrow out />
                </a>
                <a href={person.links.github} target="_blank" rel="noopener" className="btn btn-line btn-sm">
                  GitHub <Arrow out />
                </a>
                <Link to="/resume" className="btn btn-line btn-sm">
                  Interactive CV <Arrow />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
