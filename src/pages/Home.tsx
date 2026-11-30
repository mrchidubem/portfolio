import type { ReactNode } from "react";
import { Link } from "react-router";
import { education, experience, person, type Project, projects } from "../data";
import { TechMark } from "../components/icons";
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

/** Where I've worked: at most two short results per job; the CV keeps the full sentences. */
const RESULTS: Record<string, string[]> = {
  "Yuniq Technologies": [
    "Built the Setup and Mail services; 24 of 24 live checks passed at launch.",
    "Hardened sign-in: the OAuth hand-off is tied to the browser that started it, and sign-out truly ends a session.",
  ],
  "Chemical and Allied Products Plc (CAP)": ["Built responsive web apps from the interface to the database, accessible in every browser."],
  "Vivvaa Solutions": [
    "Built Django and Node.js APIs for sign-in, scan-to-pay, inventory and point of sale.",
    "Cut page load times by 30%.",
  ],
};

/** What I bring, in three plain paragraphs. */
const BRING: [string, string][] = [
  ["Backend", "Typed APIs and PostgreSQL schemas that keep money and messages right, with slow work on queues and every job safe to run twice."],
  ["Product", "Calm, fast React screens that work on any phone, in light and dark, from one set of design tokens; Ajo speaks five languages."],
  ["Reliability", "Tests that must fail when a rule breaks, and one codebase that runs on Cloudflare Workers and on Node in Docker."],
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
              <h1 className="hero2-title">
                <span className="hl">I build software</span> <span className="hl hl-key">people trust</span>{" "}
                <span className="hl">with their money</span> <span className="hl">and their work.</span>
              </h1>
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

        <div className="idx-head">
          <h3 className="idx-title">More work</h3>
          <p>Client sites and earlier builds.</p>
        </div>
        <ul className="idx">
          {MORE.map((slug) => {
            const p = project(slug);
            const shot = SCREENS[slug]!;
            return (
              <li key={slug}>
                <Link to={`/work/${slug}`} className="idx-row">
                  <span className="idx-thumb" aria-hidden>
                    <Img src={shot.desk.light} alt="" w={shot.desk.w} h={shot.desk.h} />
                  </span>
                  <span className="idx-name">{p.name}</span>
                  <span className="idx-line">{p.line}</span>
                  <span className="idx-year">{/^\d{4}$/.test(p.year) ? p.year : ""}</span>
                  <span className="idx-go" aria-hidden>
                    <Arrow />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* ---------- 02 · About ---------- */}
      <Section id="about" nav="about" eyebrow="02 · About" title="When something breaks, I find the first step that failed.">
        <div className="ed-about">
          <figure className="ed-photo">
            <img src={person.photo} width={460} height={460} loading="lazy" decoding="async" alt={`Portrait of ${person.name}`} />
            <figcaption className="ed-photo-cap">
              <strong>{person.name}</strong>
              <span>Full-stack engineer · {person.city.split(",")[0]}</span>
            </figcaption>
          </figure>
          <div className="ed-about-copy">
            <p className="ed-lead">
              I build backend services and full-stack products where being right matters: money that moves in balanced
              ledgers, email from five providers in one model, and live systems people rely on every day.
            </p>
            <p>
              I studied Electronic Engineering at the University of Nigeria, Nsukka, then trained at ALX, 3MTT and PLP
              Academy. I built fintech and point-of-sale APIs at Vivvaa Solutions and web applications at Chemical and
              Allied Products. Today I build the backend of Kyrier at Yuniq Technologies, and work remotely with Oneway on
              AI-powered retail.
            </p>
            <dl className="ed-facts">
              <div>
                <dt>Based in</dt>
                <dd>{person.city}</dd>
              </div>
              <div>
                <dt>Building for</dt>
                <dd>{person.years}+ years</dd>
              </div>
              <div>
                <dt>Degree</dt>
                <dd>B.Eng. Electronic Engineering</dd>
              </div>
            </dl>
            <Link to="/resume" className="ed-link">
              Read the CV <Arrow />
            </Link>
          </div>
        </div>
      </Section>

      {/* ---------- 03 · How I keep it true ---------- */}
      <Section id="method" nav="about" eyebrow="03 · Principles" title="How I keep it true">
        <ol className="ed-rules">
          {RULES.map((r, i) => (
            <li key={r.title}>
              <span className="ed-rule-n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <Link to={`/work/${r.slug}`} className="ed-link">
                See it in {project(r.slug).name.replace(/^The /, "the ")} <Arrow />
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      {/* ---------- 04 · Where I've worked ---------- */}
      <Section
        id="path"
        nav="path"
        eyebrow="04 · Experience"
        title="Where I've worked"
        action={
          <a href={person.cv} download className="btn btn-line btn-sm">
            Download CV <Arrow down />
          </a>
        }
      >
        <div className="tl-card">
          <ol className="tl">
            {experience
              .filter((e) => !e.todo)
              // where you are now first (a dated current role before an undated one), then back in time
              .sort((x, y) => Number(!!y.current) - Number(!!x.current) || Number(x.period === "Now") - Number(y.period === "Now"))
              .map((e) => (
                <li key={e.company} className={`tl-item ${e.current ? "now" : ""}`}>
                  <span className="tl-node">
                    <BrandLogo name={e.company} />
                  </span>
                  <div className="tl-body">
                    <div className="tl-top">
                      <h3>
                        {e.url ? (
                          <a href={e.url} target="_blank" rel="noopener">
                            {e.company}
                          </a>
                        ) : (
                          e.company
                        )}
                      </h3>
                      <p className="tl-when">
                        {e.period !== "Now" && <span>{e.period}</span>}
                        {e.current && <span className="tl-now">Current</span>}
                      </p>
                    </div>
                    <p className="tl-role">{e.role}</p>
                    <p className="tl-line">{e.text}</p>
                    {RESULTS[e.company] && (
                      <ul className="tl-results">
                        {RESULTS[e.company]?.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    )}
                    {e.work && (
                      <Link to={`/work/${e.work}`} className="ed-link tl-link">
                        The {project(e.work as Project["slug"]).name} case study <Arrow />
                      </Link>
                    )}
                  </div>
                </li>
              ))}
          </ol>
        </div>

        <h3 className="ed-sub">Education</h3>
        <ul className="ed-edu">
          {education.map((ed) => {
            const [what, when] = ed.text.split(" · ");
            return (
              <li key={ed.name}>
                <BrandLogo name={ed.name} size="sm" />
                <div className="min-w-0">
                  <strong>{what}</strong>
                  <span>
                    {ed.name} · {when}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* ---------- 05 · What I bring ---------- */}
      <Section id="capabilities" nav="stack" eyebrow="05 · Skills" title="What I bring">
        <div className="ed-bring">
          {BRING.map(([title, text]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <p className="ed-tools">
          <span>TypeScript · Node.js · Hono · PostgreSQL · Redis · Cloudflare Workers · Docker · React · Tailwind CSS · Vitest</span>
          <Link to="/resume" className="ed-link">
            Every tool, in the CV <Arrow />
          </Link>
        </p>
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
