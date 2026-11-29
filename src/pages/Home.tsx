import type { ReactNode } from "react";
import { Link } from "react-router";
import { bring, education, experience, person, type Project, projects } from "../data";
import { Crossfade, Img, SCREENS, Showcase } from "../components/showcase";
import { Arrow, Container } from "../components/ui";

const project = (slug: Project["slug"]) => projects.find((p) => p.slug === slug)!;

const FEATURED: Project["slug"][] = ["ajo", "kyrier", "beacon", "enuona", "world-book"];
const MORE: Project["slug"][] = ["fransunisoft", "movieverse", "hospital"];

/* The original Experience and Skills (before 29 Nov): its tools row and its logos. */
const OG_RULES: [string, string][] = [
  ["Break it on purpose.", "On Ajo, a script breaks each of 41 protections and runs the tests. Every break must make a test fail. Two didn't, so I closed both holes."],
  ["Say what wasn't proven.", "The World Book marks the 118 checks it never ran. If a claim on this site can't be checked, it says so."],
  ["Never trust the browser.", "The server decides what each member owes. The browser only says who is paying, so nobody can pay ₦1 and be marked as paid."],
  ["Assume it runs twice.", "Queues deliver at least once, and webhooks arrive twice. Every job checks before it acts, so a repeat does nothing."],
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
const OgLogo = ({ name }: { name: string }) =>
  OG_LOGO[name] ? (
    <img src={`/img/logos/${OG_LOGO[name]}`} alt="" width={40} height={40} loading="lazy" className="og-logo" />
  ) : (
    <span aria-hidden className="og-logo-none">
      {name.replace(/\(.*\)/, "").trim()}
    </span>
  );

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

      {/* ---------- About: the original ---------- */}
      <section id="about" data-nav-section="about" className="og part pt-6 pb-16 md:pt-8 md:pb-32">
        <Container>
          <div className="grid gap-7 md:grid-cols-12 md:gap-6">
            <figure className="og-frame w-full md:col-span-3">
              <img src={person.photo} width={460} height={460} loading="lazy" decoding="async" alt={`Portrait of ${person.name}`} className="block h-auto w-full" />
            </figure>
            <div className="md:col-span-8 md:col-start-5">
              <p className="eyebrow">About</p>
              <h2 className="display title mt-3">
                <span className="block">When something breaks,</span>
                <span className="block">I find the first step</span>
                <span className="block">that failed.</span>
              </h2>
              <div className="mt-5 max-w-[62ch] space-y-4 text-fg-2 md:mt-6">
                <p>
                  I'm Joseph Chidubem Okafor, with {person.years} years of building for the web. I studied Electronic
                  Engineering at the University of Nigeria, Nsukka, then trained in software engineering at ALX and in
                  full-stack development at PLP Academy.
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
      <section id="method" data-nav-section="about" className="og part pt-6 pb-16 md:pt-8 md:pb-32">
        <Container>
          <h2 className="display title">How I keep it true</h2>
          <ol className="cells cells-2 mt-8 md:mt-10">
            {OG_RULES.map(([title, text], i) => (
              <li key={title} className="cell">
                <span className="cell-label">
                  <span>Rule {String(i + 1).padStart(2, "0")}</span>
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------- What I bring ---------- */}
      <section id="capabilities" data-nav-section="stack" className="og part pt-6 pb-16 md:pt-8 md:pb-32">
        <Container>
          <div className="grid gap-3 md:grid-cols-12 md:items-baseline md:gap-6">
            <h2 className="display title md:col-span-5">What I bring</h2>
            <p className="lede md:col-span-7">Backend first, full-stack when the product needs it: from the first screen to the last row in the database.</p>
          </div>
          <ul className="cells cells-bring mt-8 md:mt-10">
            {bring.map((c, i) => (
              <li key={c.title} className="cell">
                <span className="cell-label">
                  <span>
                    {String(i + 1).padStart(2, "0")} / {String(bring.length).padStart(2, "0")}
                  </span>
                </span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <p className="cell-foot">{c.tools.join(" · ")}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------- Where I've worked ---------- */}
      <section id="path" data-nav-section="path" className="og part pt-6 pb-16 md:pt-8 md:pb-32">
        <Container>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="display title">Where I've worked</h2>
            <a href={person.cv} download className="btn btn-line w-full sm:w-auto">
              Download CV <Arrow down />
            </a>
          </div>
          <ol className="cells cells-2 mt-8 md:mt-10">
            {experience
              .filter((e) => !e.todo)
              .map((e) => (
                <li key={e.company} className="cell cell-job">
                  <span className="cell-label">
                    <OgLogo name={e.company} />
                    <span>
                      {e.period !== "Now" && <span>{e.period}</span>}
                      {e.current && <span className="cell-now">Current</span>}
                    </span>
                  </span>
                  <h3>
                    {e.url ? (
                      <a href={e.url} target="_blank" rel="noopener" className="tlink tlink-in">
                        {e.company}
                      </a>
                    ) : (
                      e.company
                    )}
                  </h3>
                  <p className="cell-role">{e.role}</p>
                  <p>{e.text}</p>
                  {e.work && (
                    <Link to={`/work/${e.work}`} className="cell-link">
                      The {project(e.work as Project["slug"]).name} case study <Arrow />
                    </Link>
                  )}
                </li>
              ))}
          </ol>
          <h3 className="eyebrow mt-10 md:mt-14">Education</h3>
          <ul className="cells cells-4 mt-4">
            {education.map((ed) => {
              const [what, when] = ed.text.split(" · ");
              return (
                <li key={ed.name} className="cell cell-job cell-edu">
                  <span className="cell-label">
                    <OgLogo name={ed.name} />
                    <span>{when}</span>
                  </span>
                  <h3>{what}</h3>
                  <p>{ed.name}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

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
