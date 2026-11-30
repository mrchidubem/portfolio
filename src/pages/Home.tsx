import type { ReactNode } from "react";
import { Link } from "react-router";
import { bring, education, experience, person, type Project, projects } from "../data";
import { Mark, TechMark } from "../components/icons";
import { Crossfade, Img, SCREENS, Showcase } from "../components/showcase";
import { Arrow, Container } from "../components/ui";

const project = (slug: Project["slug"]) => projects.find((p) => p.slug === slug)!;

const FEATURED: Project["slug"][] = ["ajo", "kyrier", "beacon", "enuona", "world-book"];
const MORE: Project["slug"][] = ["fransunisoft", "movieverse", "hospital"];

const ABOUT_PILLARS: {
  label: string;
  title: string;
  text: string;
}[] = [
  {
    label: "01 · Ownership",
    title: "Database to screen",
    text: "From PostgreSQL schemas, queues and Durable Objects to the React interface, design tokens and WCAG 2.2 accessibility.",
  },
  {
    label: "02 · Portability",
    title: "One codebase, two runtimes",
    text: "Services written in TypeScript to run at the Cloudflare edge and on Node.js in Docker without rewriting business logic.",
  },
  {
    label: "03 · Evidence",
    title: "Proven before launch",
    text: "OpenAPI contract gates, fault-injection suites and concurrency load tests that verify invariants before code ships.",
  },
];

const METHOD_ITEMS: {
  num: string;
  domain: string;
  title: string;
  text: string;
  metrics: [string, string][];
  slug: Project["slug"];
  linkLabel: string;
}[] = [
  {
    num: "01",
    domain: "Ajo · Payments & Ledger",
    title: "Never trust the browser.",
    text: "The server computes what each member owes and verifies every payment directly with Paystack before writing two balanced double-entry ledger rows. The browser only says who is paying.",
    metrics: [
      ["1,000", "concurrent payments balanced"],
      ["0 kobo", "ledger drift across cycles"],
    ],
    slug: "ajo",
    linkLabel: "Ajo case study",
  },
  {
    num: "02",
    domain: "Kyrier & Ajo · Queues",
    title: "Assume it runs twice.",
    text: "Queues deliver at least once, and webhooks arrive twice. Every background job claims an idempotency key under a lock before acting, so a retry never sends an email or pays a recipient twice.",
    metrics: [
      ["1× only", "execution under cycle lock"],
      ["2 runtimes", "Edge & Node.js queue parity"],
    ],
    slug: "kyrier",
    linkLabel: "Kyrier case study",
  },
  {
    num: "03",
    domain: "Ajo · Fault Injection",
    title: "Break it on purpose.",
    text: "Passing tests only count if a broken rule makes them fail. A mutation script breaks each of 41 security and ledger protections on purpose and runs the suite. Two slipped through, so I closed both.",
    metrics: [
      ["41 / 41", "deliberate breaks caught"],
      ["356", "passing server tests"],
    ],
    slug: "ajo",
    linkLabel: "Inspect test proof",
  },
  {
    num: "04",
    domain: "The World Book · Build Gates",
    title: "Say what wasn't proven.",
    text: "The World Book runs 330 of its 448 checks live on a real machine and clearly marks the 118 that are documentation or rules. Every linked PDF page is compared pixel for pixel against the original.",
    metrics: [
      ["330 / 448", "checks proven live"],
      ["631 / 631", "PDF pages pixel-identical"],
    ],
    slug: "world-book",
    linkLabel: "World Book case study",
  },
];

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

      {/* ---------- 01 · Selected work ---------- */}
      <Section
        id="work"
        nav="work"
        eyebrow="01 · Selected Work"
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

      {/* ---------- 02 · About ---------- */}
      <Section
        id="about"
        nav="about"
        eyebrow="02 · About"
        title="When something breaks, I find the first step that failed."
        sub="Trained in electronic engineering and systems architecture, focused on software that handles money, identity and high-volume state cleanly."
      >
        <div className="about-shell">
          <aside className="about-card">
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
              </div>
              <div className="about-id">
                <strong>{person.name}</strong>
                <span>{person.role}</span>
              </div>
            </div>
            <dl className="about-specs">
              <div>
                <dt>Location</dt>
                <dd>{person.city}</dd>
              </div>
              <div>
                <dt>Experience</dt>
                <dd>{person.years}+ years in production</dd>
              </div>
              <div>
                <dt>Current</dt>
                <dd>Yuniq Technologies &amp; Oneway</dd>
              </div>
              <div>
                <dt>Education</dt>
                <dd>B.Eng. Electronic Engineering</dd>
              </div>
            </dl>
          </aside>

          <div className="about-main">
            <div className="about-prose">
              <p className="about-lead">
                I build backend services and full-stack products where correctness matters: double-entry money movement,
                multi-provider email sync, and real-time operational systems.
              </p>
              <p>
                I'm Joseph Chidubem Okafor, with {person.years}+ years of building production web systems. I studied
                Electronic Engineering (B.Eng.) at the University of Nigeria, Nsukka, then completed software engineering
                fellowships at ALX, the Federal Government's 3MTT programme, and PLP Academy.
              </p>
              <p>
                Earlier, I built fintech, scan-to-pay and point-of-sale APIs for clients at Vivvaa Solutions and
                enterprise web applications at Chemical and Allied Products Plc (CAP). Today I build the core backend of
                Kyrier at Yuniq Technologies and work remotely with Oneway on AI-powered retail.
              </p>
              <div className="about-prose-foot">
                <span>TypeScript · Node.js · Hono · PostgreSQL · Redis · Cloudflare Workers · React</span>
                <Link to="/resume" className="about-cv-link">
                  View full CV <Arrow />
                </Link>
              </div>
            </div>

            <div className="about-pillars">
              {ABOUT_PILLARS.map((item) => (
                <div key={item.title} className="about-pillar">
                  <span className="about-pillar-tag">{item.label}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ---------- 03 · How I keep it true ---------- */}
      <Section
        id="method"
        nav="about"
        eyebrow="03 · Engineering Principles"
        title="How I keep it true"
        sub="The engineering invariants behind the products above: how money, background jobs, audit history and tests stay honest when a network or a server misbehaves."
      >
        <ol className="method-grid">
          {METHOD_ITEMS.map((item) => (
            <li key={item.num} className="method-card">
              <div className="method-top">
                <span className="method-code">{item.num}</span>
                <span className="method-domain">{item.domain}</span>
              </div>
              <h3>{item.title}</h3>
              <p className="method-text">{item.text}</p>
              <dl className="method-metrics">
                {item.metrics.map(([val, label]) => (
                  <div key={label}>
                    <dt>{val}</dt>
                    <dd>{label}</dd>
                  </div>
                ))}
              </dl>
              <div className="method-foot">
                <Link to={`/work/${item.slug}`} className="method-link">
                  {item.linkLabel} <Arrow />
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* ---------- 04 · Where I've worked & Education (Matched 1:1 with Header Nav Order) ---------- */}
      <Section
        id="path"
        nav="path"
        eyebrow="04 · Experience"
        title="Where I've worked"
        sub="Five years of production engineering across distributed email infrastructure, AI retail, enterprise manufacturing and fintech."
        action={
          <a href={person.cv} download className="btn btn-line btn-sm">
            Download CV <Arrow down />
          </a>
        }
      >
        <ol className="career-list">
          {experience
            .filter((e) => !e.todo)
            .map((e) => (
              <li key={e.company} className="career-card">
                <div className="career-meta">
                  <div className="career-brand">
                    <BrandLogo name={e.company} />
                    <div className="career-brand-copy">
                      <div className="career-when">
                        <span>{e.period}</span>
                        {e.current && (
                          <span className="status live">
                            <span aria-hidden />
                            Current
                          </span>
                        )}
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
                      <Link to={`/work/${e.work}`} className="method-link">
                        Read the {project(e.work as Project["slug"]).name} case study <Arrow />
                      </Link>
                    </div>
                  )}
                </div>
              </li>
            ))}
        </ol>

        <div className="edu-block">
          <div className="edu-head">
            <div>
              <p className="sec-eyebrow">Academic &amp; Technical Training</p>
              <h3>Education &amp; Credentials</h3>
            </div>
          </div>
          <ul className="edu-grid">
            {education.map((ed) => {
              const [what, when] = ed.text.split(" · ");
              return (
                <li key={ed.name} className="edu-card">
                  <div className="edu-card-top">
                    <BrandLogo name={ed.name} size="sm" />
                    <span className="edu-when">{when}</span>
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

      {/* ---------- 05 · What I bring ---------- */}
      <Section
        id="capabilities"
        nav="stack"
        eyebrow="05 · Capabilities & Stack"
        title="What I bring"
        sub="Backend first, full-stack when the product needs it: seven core engineering domains from the first screen to the last row in the database."
      >
        <div className="spec-ledger">
          <div className="spec-header" aria-hidden>
            <span>DOMAIN</span>
            <span>ARCHITECTURAL STANDARD</span>
            <span>PRODUCTION TOOLING</span>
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
                  {c.tools.map((t) => (
                    <li key={t} className="tech-chip">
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

      {/* ---------- 06 · Contact ---------- */}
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
