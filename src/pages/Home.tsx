import type { ReactNode } from "react";
import { Link } from "react-router";
import { bring, education, experience, person, type Project, projects } from "../data";
import { Mark, TechMark } from "../components/icons";
import { Crossfade, Img, SCREENS, Showcase } from "../components/showcase";
import { Arrow, Container } from "../components/ui";

const project = (slug: Project["slug"]) => projects.find((p) => p.slug === slug)!;

const FEATURED: Project["slug"][] = ["ajo", "kyrier", "beacon", "enuona", "world-book"];
const MORE: Project["slug"][] = ["fransunisoft", "movieverse", "hospital"];

/** How I keep it true: four rules, each with the product where it can be seen. */
const RULES: { title: string; text: string; slug: Project["slug"] }[] = [
  {
    title: "Never trust the browser.",
    text: "The server decides what each member owes and checks every payment with Paystack before it writes two balanced ledger entries. The browser only says who is paying.",
    slug: "ajo",
  },
  {
    title: "Assume it runs twice.",
    text: "Queues deliver at least once and webhooks arrive twice. Every job takes a lock and checks its key before it acts, so a retry never sends an email or pays anyone twice.",
    slug: "kyrier",
  },
  {
    title: "Break it on purpose.",
    text: "A test only counts if breaking a rule makes it fail. A script breaks each of Ajo's 41 protections on purpose; two slipped through, so I closed both.",
    slug: "ajo",
  },
  {
    title: "Say what wasn't proven.",
    text: "The World Book runs 330 of its 448 checks on a real machine and clearly marks the 118 it didn't. If a claim can't be checked, it says so.",
    slug: "world-book",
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

      {/* ---------- About ---------- */}
      <section id="about" data-nav-section="about" className="sec ed">
        <Container>
          <div className="ed-about">
            <figure className="ed-photo">
              <img src={person.photo} width={460} height={460} loading="lazy" decoding="async" alt={`Portrait of ${person.name}`} />
            </figure>
            <div>
              <p className="ed-kicker">About</p>
              <h2 className="ed-title">When something breaks, I find the first step that failed.</h2>
              <div className="ed-body">
                <p>
                  I build backend services and full-stack products where being right matters: money that moves in balanced
                  ledgers, email from five providers in one model, and live systems people rely on every day.
                </p>
                <p>
                  I studied Electronic Engineering at the University of Nigeria, Nsukka, then trained at ALX, 3MTT and PLP
                  Academy. I built fintech and point-of-sale APIs at Vivvaa Solutions and web applications at Chemical and
                  Allied Products. Today I build the backend of Kyrier at Yuniq Technologies, and work remotely with Oneway
                  on AI-powered retail.
                </p>
              </div>
              <p className="ed-facts">
                <span>{person.city}</span>
                <span>{person.years}+ years</span>
                <span>B.Eng. Electronic Engineering</span>
                <Link to="/resume" className="ed-link">
                  Read the CV <Arrow />
                </Link>
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- How I keep it true ---------- */}
      <section id="method" data-nav-section="about" className="sec ed">
        <Container>
          <div className="ed-head">
            <h2 className="ed-title ed-title-md">How I keep it true</h2>
            <p>Four rules behind everything above.</p>
          </div>
          <ol className="ed-rules">
            {RULES.map((r) => (
              <li key={r.title} className="ed-rule">
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                <Link to={`/work/${r.slug}`} className="ed-link">
                  See it in {project(r.slug).name.replace(/^The /, "the ")} <Arrow />
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </section>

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
