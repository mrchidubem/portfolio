import { Link, useParams } from "react-router";
import { projects } from "../data";
import { OneShape, OutLink, PayTwice, SealCheck } from "../components/proofs";
import { GALLERY, Img, SCREENS, Showcase } from "../components/showcase";
import { Arrow, Container } from "../components/ui";
import { KyrierArchitecture, Layers, MacWindow, ProjectVisual, architecture } from "../components/visuals";
import NotFound from "./NotFound";

/** A case page: what it is, real screens, the numbers, how it works, how it's built, the hard parts. */
export default function Project() {
  const { slug } = useParams();
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) return <NotFound />;
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const screens = SCREENS[p.slug];
  const gallery = GALLERY[p.slug];
  const status = p.status === "Live" ? "live" : p.status === "At work" ? "work" : "soon";

  return (
    <>
      <section className="case-hero">
        <Container>
          <Link to="/#work" className="case-back">
            <Arrow className="rotate-180" /> All work
          </Link>
          <div className="case-hero-grid">
            <div>
              <div className="work-meta">
                <span className={`status ${status}`}>
                  <span aria-hidden />
                  {p.status}
                </span>
                {/^\d{4}$/.test(p.year) && <span>{p.year}</span>}
              </div>
              <h1 className="case-title">{p.name}</h1>
              <p className="case-lede">{p.summary}</p>
              {p.url && (
                <div className="work-actions">
                  <OutLink href={p.slug === "ajo" || p.slug === "beacon" ? `${p.url}/demo` : p.url} className="btn">
                    {p.slug === "ajo" || p.slug === "beacon" ? "Try the demo" : p.slug === "kyrier" ? "Visit Kyrier" : `Open ${p.name}`}
                  </OutLink>
                  {(p.slug === "ajo" || p.slug === "beacon") && (
                    <OutLink href={p.url} className="btn btn-line">
                      {`Open ${p.name}`}
                    </OutLink>
                  )}
                </div>
              )}
            </div>
            <dl className="glance">
              <div>
                <dt>Role</dt>
                <dd>{p.role}</dd>
              </div>
              {/^\d{4}$/.test(p.year) && (
                <div>
                  <dt>Year</dt>
                  <dd>{p.year}</dd>
                </div>
              )}
              {p.url && (
                <div>
                  <dt>Website</dt>
                  <dd>
                    <a href={p.url} target="_blank" rel="noopener" className="tlink [overflow-wrap:anywhere]">
                      {p.url.replace("https://", "")}
                    </a>
                  </dd>
                </div>
              )}
              <div>
                <dt>Built with</dt>
                <dd className="glance-stack">
                  {p.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      <section className="case-block">
        <Container>
          {screens ? <Showcase url={p.url} screens={screens} eager /> : <ProjectVisual p={p} />}
          {p.status === "In progress" && (
            <p className="case-note">A working prototype on sample data. The services behind it are being built next.</p>
          )}
          {gallery && (
            <div className="gallery">
              {gallery.map((g) => (
                <figure key={g.set.light}>
                  <div className="gallery-frame">
                    <div className={g.set.dark ? "only-light" : ""}>
                      <Img src={g.set.light} alt={g.caption} w={g.set.w} h={g.set.h} />
                    </div>
                    {g.set.dark && (
                      <div className="only-dark">
                        <Img src={g.set.dark} alt={g.caption} w={g.set.w} h={g.set.h} />
                      </div>
                    )}
                  </div>
                  <figcaption>{g.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </Container>
      </section>

      {p.results && (
        <section className="case-block">
          <Container>
            <dl className="case-results">
              {p.results.map(([n, label]) => (
                <div key={label}>
                  <dt>{n}</dt>
                  <dd>{label}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      )}

      <section className="case-block">
        <Container>
          <h2 className="case-h2">{p.builtTitle}</h2>
          <ul className="case-cards">
            {p.built.map((b) => (
              <li key={b.title}>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {p.slug === "ajo" && (
        <section className="case-block">
          <Container>
            <h2 className="case-h2">Try it yourself</h2>
            <p className="case-sub">The pot can only go out once, however many times the payout is asked for at the same moment.</p>
            <div className="mt-6">
              <PayTwice level={3} />
            </div>
          </Container>
        </section>
      )}

      {p.slug === "beacon" && (
        <section className="case-block">
          <Container>
            <h2 className="case-h2">Try it yourself</h2>
            <p className="case-sub">Every status entry is sealed to the one before it. Change a word and the check fails.</p>
            <div className="mt-6">
              <SealCheck level={3} />
            </div>
            <h2 className="case-h2 mt-16">The first minute, played back</h2>
            <p className="case-sub">
              Any incident can be replayed from Beacon's log: each region's failed check in order, the confirmation, the page
              to whoever is on call, their answer, and the note to customers.
            </p>
            <div className="mt-6">
              <div className="only-light">
                <MacWindow
                  reveal
                  src="/img/beacon-replay.webp"
                  w={1600}
                  h={1000}
                  title="Beacon · Replay"
                  status="Answered in 21 seconds"
                  alt="Beacon replaying an incident across Paris and Atlanta."
                />
              </div>
              <div className="only-dark">
                <MacWindow
                  reveal
                  src="/img/beacon-replay-dark.webp"
                  w={1600}
                  h={1000}
                  title="Beacon · Replay"
                  status="Answered in 21 seconds"
                  alt="Beacon replaying an incident across Paris and Atlanta."
                />
              </div>
            </div>
          </Container>
        </section>
      )}

      {p.slug === "world-book" && (
        <section className="case-block">
          <Container>
            <div className="case-callout">
              <h2 className="case-h2">Not one pixel moved</h2>
              <p className="case-sub">
                With all 1,846 links added, every one of the 631 pages still matches the original, pixel for pixel.
              </p>
              <Link to="/writing/how-i-built-the-world-book" className="btn mt-5">
                How I built it <Arrow />
              </Link>
            </div>
          </Container>
        </section>
      )}

      {p.slug === "kyrier" && (
        <section className="case-block">
          <Container>
            <h2 className="case-h2">Five providers, one shape</h2>
            <p className="case-sub">
              The code belongs to Yuniq Technologies and stays private. This shows the idea with the providers' public
              formats: each one's message becomes the same shape inside Kyrier.
            </p>
            <div className="mt-6">
              <OneShape />
            </div>
          </Container>
        </section>
      )}

      {(architecture[p.slug] || p.slug === "kyrier") && (
        <section className="case-block">
          <Container>
            <h2 className="case-h2">How it's built</h2>
            {architecture[p.slug] && (
              <>
                <div className="case-panel">
                  <Layers slug={p.slug} />
                </div>
                <p className="case-note">{architecture[p.slug].note}</p>
              </>
            )}
            {p.slug === "kyrier" && (
              <div className="case-panel overflow-x-auto">
                <KyrierArchitecture />
              </div>
            )}
          </Container>
        </section>
      )}

      {p.hard.length > 0 && (
        <section className="case-block">
          <Container>
            <h2 className="case-h2">The hard parts</h2>
            <ul className="case-cards">
              {p.hard.map((h) => (
                <li key={h.title}>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {p.note && (
        <section className="case-block">
          <Container>
            <p className="case-callout text-[14.5px] text-fg-2">{p.note}</p>
          </Container>
        </section>
      )}

      <section className="case-block pb-20">
        <Container>
          <Link to={`/work/${next.slug}`} className="case-next">
            <span className="min-w-0">
              <span className="text-[13px] text-muted">Next project</span>
              <span className="case-next-name">{next.name}</span>
              <span className="mt-1 block text-[14px] text-fg-2">{next.line}</span>
            </span>
            <Arrow className="size-5! shrink-0" />
          </Link>
        </Container>
      </section>
    </>
  );
}
