import type { ReactNode } from "react";
import { Link } from "react-router";
import { capabilities, education, experience, person, type Project, projects } from "../data";
import { Crossfade, Img, SCREENS, Showcase } from "../components/showcase";
import { Arrow, Container } from "../components/ui";

const project = (slug: Project["slug"]) => projects.find((p) => p.slug === slug)!;

const FEATURED: Project["slug"][] = ["ajo", "kyrier", "beacon", "enuona", "world-book"];
const MORE: Project["slug"][] = ["fransunisoft", "movieverse", "hospital"];

const Lines = ({ lines }: { lines: string[] }) => lines.map((l) => (
  <span key={l} className="block">
    {l}
  </span>
));

/** How I keep it true: four rules, each with where it was proven. */
const RULES: [string, string][] = [
  ["Break it on purpose.", "On Ajo, a script breaks each of 41 protections and runs the tests. Every break must make a test fail. Two didn't, so I closed both holes."],
  ["Say what wasn't proven.", "The World Book marks the 118 checks it never ran. If a claim on this site can't be checked, it says so."],
  ["Never trust the browser.", "The server decides what each member owes. The browser only says who is paying, so nobody can pay ₦1 and be marked as paid."],
  ["Assume it runs twice.", "Queues deliver at least once, and webhooks arrive twice. Every job checks before it acts, so a repeat does nothing."],
];



function Section({ id, nav, title, sub, children }: { id: string; nav?: string; title: string; sub?: string; children: ReactNode }) {
  return (
    <section id={id} data-nav-section={nav} className="sec">
      <Container>
        <header className="sec-head">
          <h2>{title}</h2>
          {sub && <p>{sub}</p>}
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
              <p className="hero2-kicker">
                <img src="/img/joseph-avatar.webp" alt="" width={28} height={28} className="hero2-avatar" />
                {person.name} · Full-stack engineer
              </p>
              <h1 className="hero2-title">I build software people trust with their money and their work.</h1>
              <p className="hero2-lede">
                {person.years}+ years shipping payments, real-time apps and the backends behind them, from the database to
                the screen. Based in {person.city.split(",")[0]}, working with teams anywhere.
              </p>
              <div className="hero2-actions">
                <a href="#work" className="btn">
                  See my work <Arrow down />
                </a>
                <a href={person.cv} download className="btn btn-line">
                  Download CV
                </a>
                <button type="button" data-copy={person.email} className="btn btn-ghost">
                  <span data-copy-label>Copy email</span>
                </button>
              </div>
            </div>
            <Crossfade
              items={(["ajo", "kyrier", "beacon", "enuona"] as const).map((slug) => ({ url: project(slug).url, screens: SCREENS[slug]! }))}
            />
          </div>
          <dl className="facts">
            {(
              [
                [`${person.years}+ years`, "building software"],
                [String(projects.filter((p) => p.status === "Live").length), "products live today"],
                ["356", "tests on Ajo, all passing"],
                ["5", "languages Ajo speaks"],
              ] as const
            ).map(([n, label]) => (
              <div key={label}>
                <dt>{n}</dt>
                <dd>{label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ---------- Selected work ---------- */}
      <Section id="work" nav="work" title="Selected work" sub="Products I designed and built end to end. Every screen below is the live product.">
        <div className="work-list">
          {FEATURED.map((slug, i) => {
            const p = project(slug);
            const screens = SCREENS[slug]!;
            return (
              <article key={slug} className={`work-card ${i % 2 ? "flip" : ""}`}>
                <div className="work-copy">
                  <div className="work-meta">
                    <StatusDot status={p.status} />
                    <span>{p.year}</span>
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
                  <p className="work-stack">{p.stack.slice(0, 6).join(" · ")}</p>
                  <div className="work-actions">
                    <Link to={`/work/${slug}`} className="btn btn-sm">
                      Case study <Arrow />
                    </Link>
                    {p.url && (
                      <a href={slug === "ajo" ? `${p.url}/demo` : p.url} target="_blank" rel="noopener" className="btn btn-line btn-sm">
                        {slug === "ajo" ? "Try the demo" : slug === "kyrier" ? "Visit Kyrier" : "Open it"} <Arrow out />
                      </a>
                    )}
                  </div>
                </div>
                <Showcase url={p.url} screens={screens} />
              </article>
            );
          })}
        </div>

        <h3 className="more-title">More work</h3>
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
                  </div>
                  <h4>{p.name}</h4>
                  <p>{p.line}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* ---------- About ---------- */}
      <section id="about" data-nav-section="about" className="sec">
        <Container>
          <div className="o-about">
            <figure className="o-photo">
              <img src={person.photo} width={460} height={460} loading="lazy" decoding="async" alt={`Portrait of ${person.name}`} />
            </figure>
            <div>
              <p className="o-kicker">About</p>
              <h2 className="o-title">
                <Lines lines={["When something breaks,", "I find the first step", "that failed."]} />
              </h2>
              <div className="o-body">
                <p>
                  I'm {person.name}, with {person.years} years of building for the web. I studied Electronic Engineering at
                  the University of Nigeria, Nsukka, then trained in software engineering at ALX and in full-stack
                  development at PLP Academy.
                </p>
                <p>
                  I built for clients at Vivvaa Solutions and web applications at Chemical and Allied Products. Today I
                  build the backend of Kyrier at Yuniq Technologies, and work remotely with Oneway on AI-powered retail.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- How I keep it true ---------- */}
      <section id="method" data-nav-section="about" className="sec">
        <Container>
          <h2 className="o-title">How I keep it true</h2>
          <ol className="o-rules">
            {RULES.map(([title, text], i) => (
              <li key={title}>
                <span className="o-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------- What I bring ---------- */}
      <section id="capabilities" data-nav-section="stack" className="sec">
        <Container>
          <div className="o-head">
            <h2 className="o-title">What I bring</h2>
            <p>Backend first, full-stack when the product needs it: from the first screen to the last row in the database.</p>
          </div>
          <ol className="ledger">
            {capabilities.map((c) => (
              <li key={c.title}>
                <h3>{c.title}</h3>
                <div>
                  <p className="ledger-text">{c.text}</p>
                  <p className="ledger-proof">
                    <Link to={`/work/${c.proof.slug}`}>{project(c.proof.slug).name}</Link>
                    {c.proof.text}
                  </p>
                  <p className="ledger-tools">{c.tools.join(" · ")}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------- Where I've worked ---------- */}
      <section id="path" data-nav-section="path" className="sec">
        <Container>
          <div className="o-head o-head-btn">
            <h2 className="o-title">Where I've worked</h2>
            <a href={person.cv} download className="btn btn-line">
              Download CV <Arrow down />
            </a>
          </div>
          <ol className="ledger ledger-jobs">
            {experience
              .filter((e) => !e.todo)
              .map((e) => (
                <li key={e.company}>
                  <p className="ledger-when">
                    {e.period === "Now" ? "Current" : e.period}
                    {e.current && e.period !== "Now" && <span>Current</span>}
                  </p>
                  <div>
                    <h3>
                      {e.url ? (
                        <a href={e.url} target="_blank" rel="noopener" className="tlink">
                          {e.company}
                        </a>
                      ) : (
                        e.company
                      )}
                    </h3>
                    <p className="ledger-role">{e.role}</p>
                    <p className="ledger-text">{e.text}</p>
                    {e.impact && (
                      <ul className="ledger-impact">
                        {e.impact.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    )}
                    {e.work && (
                      <Link to={`/work/${e.work}`} className="ledger-link">
                        The {project(e.work as Project["slug"]).name} case study <Arrow />
                      </Link>
                    )}
                  </div>
                </li>
              ))}
          </ol>

          <h3 className="ledger-sub">Education</h3>
          <ol className="ledger ledger-edu">
            {education.map((e) => {
              const [what, when] = e.text.split(" · ");
              return (
                <li key={e.name}>
                  <p className="ledger-when">{when}</p>
                  <div>
                    <h4>{what}</h4>
                    <p className="ledger-role">{e.name}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* ---------- Contact ---------- */}
      <section id="contact" data-nav-section="contact" className="sec">
        <Container>
          <div className="o-contact">
            <div>
              <p className="o-kicker">
                Open to collaboration · Lagos, <span data-clock>--:--</span> WAT
              </p>
              <h2 className="o-big">
                <Lines lines={["Checked?", "Let's talk."]} />
              </h2>
              <p className="o-lede">If you're building something that has to be right, I'd like to hear about it.</p>
            </div>
            <div>
              <a href={`mailto:${person.email}`} className="o-mail">
                <span className="tlink">{person.email}</span>
              </a>
              <div className="o-actions">
                <button type="button" data-copy={person.email} className="btn">
                  Copy the address
                </button>
                <Link to="/resume" className="btn btn-line">
                  Read the CV <Arrow />
                </Link>
              </div>
              <div className="o-social">
                {(
                  [
                    ["GitHub", person.links.github],
                    ["LinkedIn", person.links.linkedin],
                    ["X", person.links.x],
                  ] as const
                ).map(([label, href]) => (
                  <a key={label} href={href} target="_blank" rel="noopener" className="tlink">
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
