import type { ReactNode } from "react";
import { Link } from "react-router";
import { capabilities, daily, education, experience, person, type Project, projects, strengths } from "../data";
import { AreaIcon, TechMark } from "../components/icons";
import { Crossfade, Img, SCREENS, Showcase } from "../components/showcase";
import { Arrow, Container } from "../components/ui";

const project = (slug: Project["slug"]) => projects.find((p) => p.slug === slug)!;

const FEATURED: Project["slug"][] = ["ajo", "kyrier", "beacon", "enuona", "world-book"];
const MORE: Project["slug"][] = ["fransunisoft", "movieverse", "hospital"];

const LOGO: Record<string, string> = {
  Oneway: "oneway.png",
  "Yuniq Technologies": "yuniq.svg",
  "Chemical and Allied Products Plc (CAP)": "cap.png",
  "Vivvaa Solutions": "vivvaa.png",
  "University of Nigeria, Nsukka": "unn.png",
  ALX: "alx.png",
  "PLP Academy (Power Learn Project)": "plp.png",
};

/** A company or school mark on a white tile, so every logo reads on both themes; initials when there is no logo. */
function Logo({ name, small = false }: { name: string; small?: boolean }) {
  const file = LOGO[name];
  return (
    <span className={`logo-tile ${small ? "sm" : ""}`} aria-hidden>
      {file ? (
        <img src={`/img/logos/${file}`} alt="" width={40} height={40} loading="lazy" />
      ) : (
        <b>{name.replace(/\(.*\)/, "").trim().slice(0, 4)}</b>
      )}
    </span>
  );
}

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

/** One skill: what I do, where it can be seen, and the tools behind it on request (client.ts opens them). */
function Strength({ s }: { s: (typeof strengths)[number] }) {
  const id = `tools-${s.title.toLowerCase().replace(/[^a-z]+/g, "-")}`;
  return (
    <div className="strength">
      <span className="strength-icon" aria-hidden>
        <AreaIcon title={s.icon} className="size-[19px]" />
      </span>
      <div className="strength-copy">
        <h3>{s.title}</h3>
        <p>{s.text}</p>
      </div>
      <p className="strength-seen">
        <span>Seen in</span>
        {s.seen.map((slug) => (
          <Link key={slug} to={`/work/${slug}`}>
            {project(slug).name}
          </Link>
        ))}
      </p>
      <button type="button" data-toggle className="strength-toggle" aria-expanded="false" aria-controls={id}>
        <span className="sr-only">The tools for {s.title.toLowerCase()}</span>
        <span aria-hidden className="strength-plus" />
      </button>
      <div id={id} className="strength-tools" hidden>
        {s.groups.map((g) => {
          const c = capabilities.find((x) => x.title === g);
          return c ? (
            <p key={g}>
              <span>{g}</span>
              {c.tools.join(" · ")}
            </p>
          ) : null;
        })}
      </div>
    </div>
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
      <Section id="about" nav="about" title="About">
        <div className="about-grid">
          <img src={person.photo} alt={person.name} width={460} height={460} loading="lazy" className="about-photo" />
          <div className="about-copy">
            <p className="about-lede">
              I'm {person.first}, an engineer from Lagos with a degree in Electronic Engineering. I build the whole product:
              the design, the screens, and the backend that keeps people's money and messages safe.
            </p>
            <p>
              {person.now}. Before that I built web and financial applications at Chemical and Allied Products and Vivvaa
              Solutions.
            </p>
            <div className="principles">
              {(
                [
                  ["Trust is the product", "Money and messages only work when people believe them. I design so the record can be checked, not just claimed."],
                  ["Fast is a feature", "A message should arrive before you look up, and a payment confirm before you worry."],
                  ["Proof over promises", "I test what I ship, and I measure before I call anything fast."],
                ] as const
              ).map(([title, text]) => (
                <div key={title} className="principle">
                  <h4>{title}</h4>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ---------- Experience ---------- */}
      <section id="path" data-nav-section="path" className="sec">
        <Container>
          <header className="sec-head sec-head-row">
            <div>
              <h2>Experience</h2>
              <p>Four years of shipping, from client products to the backend of an email platform.</p>
            </div>
            <a href={person.cv} download className="btn btn-line">
              Download CV <Arrow down />
            </a>
          </header>
          <ol className="jobs">
            {experience
              .filter((e) => !e.todo)
              .map((e) => (
                <li key={e.company} className="job">
                  <div className="job-side">
                    <Logo name={e.company} />
                    <div className="job-when">
                      {e.period !== "Now" && <span>{e.period}</span>}
                      {e.current && (
                        <span className="status work">
                          <span aria-hidden />
                          Current
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="job-main">
                    <h3>
                      {e.url ? (
                        <a href={e.url} target="_blank" rel="noopener" className="tlink">
                          {e.company}
                        </a>
                      ) : (
                        e.company
                      )}
                    </h3>
                    <p className="job-role">{e.role}</p>
                    <p className="job-text">{e.text}</p>
                    {e.results && (
                      <dl className="job-results">
                        {e.results.map(([n, label]) => (
                          <div key={label}>
                            <dt>{n}</dt>
                            <dd>{label}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    {e.highlights && (
                      <ul className="job-points">
                        {e.highlights.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    )}
                    {(e.tools || e.work) && (
                      <div className="job-foot">
                        {e.tools && (
                          <ul className="job-tools">
                            {e.tools.map((t) => (
                              <li key={t}>
                                <TechMark name={t} size={14} />
                                {t}
                              </li>
                            ))}
                          </ul>
                        )}
                        {e.work && (
                          <Link to={`/work/${e.work}`} className="job-case tlink">
                            The {project(e.work as Project["slug"]).name} case study <Arrow />
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                </li>
              ))}
          </ol>

          <h3 className="edu-title">Education</h3>
          <ul className="edu-list">
            {education.map((e) => (
              <li key={e.name}>
                <Logo name={e.name} small />
                <div className="min-w-0">
                  <strong>{e.name}</strong>
                  <span>{e.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------- Skills ---------- */}
      <Section id="capabilities" nav="stack" title="Skills" sub="Backend first, full-stack when the product needs it. Every skill below can be seen in a live product.">
        <div className="daily">
          <h3>Every day</h3>
          <ul>
            {daily.map((t) => (
              <li key={t}>
                <TechMark name={t} size={22} />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="strengths">
          {strengths.map((st) => (
            <Strength key={st.title} s={st} />
          ))}
        </div>
      </Section>

      {/* ---------- Contact ---------- */}
      <section id="contact" data-nav-section="contact" className="sec">
        <Container>
          <div className="contact-card">
            <div>
              <h2>Let's build something people trust.</h2>
              <p>
                Open to full-time roles and selected projects. Email is the quickest way to reach me.
              </p>
            </div>
            <div className="contact-actions">
              <a href={`mailto:${person.email}`} className="btn">
                {person.email}
              </a>
              <div className="contact-links">
                <a href={person.links.linkedin} target="_blank" rel="noopener" className="btn btn-line btn-sm">
                  LinkedIn <Arrow out />
                </a>
                <a href={person.links.github} target="_blank" rel="noopener" className="btn btn-line btn-sm">
                  GitHub <Arrow out />
                </a>
                <Link to="/resume" className="btn btn-line btn-sm">
                  CV <Arrow />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
