import type { ReactNode } from "react";
import { Link } from "react-router";
import { bring, education, experience, person, type Project, projects } from "../data";
import { Mark, TechMark } from "../components/icons";
import { Crossfade, Img, SCREENS, Showcase } from "../components/showcase";
import { Arrow, Container } from "../components/ui";

const project = (slug: Project["slug"]) => projects.find((p) => p.slug === slug)!;

const FEATURED: Project["slug"][] = ["ajo", "kyrier", "beacon", "enuona", "world-book"];
const MORE: Project["slug"][] = ["fransunisoft", "movieverse", "hospital"];

const METHOD_RULES: {
  code: string;
  domain: string;
  title: string;
  text: string;
  proof: string;
  slug: Project["slug"];
  linkLabel: string;
}[] = [
  {
    code: "RULE 01",
    domain: "Ajo · Payments & Ledger",
    title: "Never trust the browser.",
    text: "The server decides what each member owes and verifies every transaction directly with Paystack before recording a pair of double-entry ledger rows. The browser only says who is paying, so nobody can pay ₦1 and be marked as paid.",
    proof: "Server-authoritative amounts · 1,000 concurrent payments balanced to the kobo",
    slug: "ajo",
    linkLabel: "Ajo case study",
  },
  {
    code: "RULE 02",
    domain: "Kyrier & Ajo · Queues",
    title: "Assume it runs twice.",
    text: "Queues deliver at least once, and webhooks arrive twice. Every background job carries an idempotency key and claims its work under a lock before acting, so a retry never sends an email or pays a recipient twice.",
    proof: "At-least-once queues · Idempotent job locks across Cloudflare & Node.js",
    slug: "kyrier",
    linkLabel: "Kyrier case study",
  },
  {
    code: "RULE 03",
    domain: "Ajo & Beacon · Fault Injection",
    title: "Break it on purpose.",
    text: "On Ajo, an automated mutation harness breaks each of 41 security and ledger protections on purpose and runs the test suite. Every break must make a test fail. Two did not, so I closed both holes before launch.",
    proof: "41 / 41 deliberate fault-injection breaks caught · 356 passing server tests",
    slug: "ajo",
    linkLabel: "Inspect test proof",
  },
  {
    code: "RULE 04",
    domain: "The World Book · Verification",
    title: "Say what wasn't proven.",
    text: "The World Book runs 330 of its 448 engineering checks live on a real machine and explicitly marks the 118 checks that are documentation or architectural rules. If a claim on this site cannot be checked, it says so upfront.",
    proof: "330 live-proven checks · 631 / 631 PDF pages verified pixel-identical",
    slug: "world-book",
    linkLabel: "World Book case study",
  },
];

const ABOUT_PILLARS: { label: string; title: string; text: string }[] = [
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
    text: "OpenAPI contract tests, mutation harnesses and concurrency load tests that verify invariants before code ships.",
  },
];

const OG_LOGO: Record<string, string> = {
  Oneway: "oneway.png",
  "Yuniq Technologies": "yuniq.svg",
  "Chemical and Allied Products Plc (CAP)": "cap.png",
  "Vivvaa Solutions": "vivvaa.png",
  "University of Nigeria, Nsukka": "unn.png",
  ALX: "alx.png",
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
      <section className="hero2" data-nav-section="top">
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

      {/* ---------- About ---------- */}
      <Section
        id="about"
        nav="about"
        eyebrow="02 · Engineering Profile"
        title="When something breaks, I find the first step that failed."
        sub="Trained in electronic engineering and systems architecture, focused on software that handles money, identity and high-volume state cleanly."
      >
        <div className="about-shell">
          <aside className="about-card">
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
            <div className="about-meta">
              <div className="about-id">
                <strong>{person.name}</strong>
                <span>{person.role}</span>
              </div>
              <dl className="about-specs">
                <div>
                  <dt>Base</dt>
                  <dd>{person.city} (UTC+1)</dd>
                </div>
                <div>
                  <dt>Current</dt>
                  <dd>Yuniq Technologies &amp; Oneway</dd>
                </div>
                <div>
                  <dt>Degree</dt>
                  <dd>B.Eng. Electronic Engineering</dd>
                </div>
              </dl>
            </div>
          </aside>

          <div className="about-main">
            <div className="about-prose">
              <p>
                I'm <strong>Joseph Chidubem Okafor</strong>, a backend and full-stack engineer with {person.years}+ years
                of building production web systems. I studied Electronic Engineering at the{" "}
                <strong>University of Nigeria, Nsukka</strong>, then trained in software engineering at{" "}
                <strong>ALX</strong> and full-stack development at <strong>PLP Academy</strong>.
              </p>
              <p>
                Earlier, I engineered financial and enterprise web applications for clients at{" "}
                <strong>Vivvaa Solutions</strong> and built internal and customer platforms at{" "}
                <strong>Chemical and Allied Products Plc (CAP)</strong>. Today I build the core backend services of{" "}
                <strong>Kyrier</strong> at <strong>Yuniq Technologies</strong>, and work remotely with{" "}
                <strong>Oneway</strong> on AI-powered retail and self-checkout systems.
              </p>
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

      {/* ---------- How I keep it true ---------- */}
      <Section
        id="method"
        nav="about"
        eyebrow="03 · Architecture & Verification"
        title="How I keep it true"
        sub="The engineering invariants behind the products above: how money, background jobs, audit history and tests stay honest when a network or a server misbehaves."
      >
        <ol className="method-grid">
          {METHOD_RULES.map((rule) => (
            <li key={rule.code} className="method-card">
              <div className="method-top">
                <span className="method-code">{rule.code}</span>
                <span className="method-domain">{rule.domain}</span>
              </div>
              <h3>{rule.title}</h3>
              <p className="method-text">{rule.text}</p>
              <div className="method-foot">
                <p className="method-proof">{rule.proof}</p>
                <Link to={`/work/${rule.slug}`} className="method-link">
                  {rule.linkLabel} <Arrow />
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* ---------- What I bring ---------- */}
      <Section
        id="capabilities"
        nav="stack"
        eyebrow="04 · Capabilities & Stack"
        title="What I bring"
        sub="Backend first, full-stack when the product needs it: from the first screen to the last row in the database."
      >
        <ul className="cap-grid">
          {bring.map((c, i) => {
            const isWide = i === bring.length - 1;
            return (
              <li key={c.title} className={`cap-card ${isWide ? "cap-card-wide" : ""}`}>
                <div className="cap-head">
                  <div className="cap-top">
                    <span className="cap-idx">
                      {String(i + 1).padStart(2, "0")} / {String(bring.length).padStart(2, "0")}
                    </span>
                    <span className="cap-marks" aria-hidden>
                      {c.marks.slice(0, 4).map((m) => (
                        <span key={m} className="cap-mark">
                          <Mark name={m} size={13} hidden />
                        </span>
                      ))}
                    </span>
                  </div>
                  <h3>{c.title}</h3>
                  <p className="cap-text">{c.text}</p>
                </div>
                <ul className="cap-tools" aria-label={`${c.title} tools`}>
                  {c.tools.map((t) => (
                    <li key={t} className="tech-chip">
                      <TechMark name={t} size={12} />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* ---------- Where I've worked ---------- */}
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
            .map((e) => (
              <li key={e.company} className="career-card">
                <div className="career-meta">
                  <div className="career-brand">
                    <BrandLogo name={e.company} />
                    <div>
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
            ))}
        </ol>

        <div className="edu-block">
          <div className="edu-head">
            <p className="sec-eyebrow">Academic &amp; Technical Training</p>
            <h3>Education &amp; Fellowships</h3>
          </div>
          <ul className="edu-grid">
            {education.map((ed) => {
              const [what, when] = ed.text.split(" · ");
              return (
                <li key={ed.name} className="edu-card">
                  <BrandLogo name={ed.name} size="sm" />
                  <div className="edu-copy">
                    <div className="edu-top">
                      <span className="edu-when">{when}</span>
                    </div>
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
