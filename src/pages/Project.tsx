import { Link, useParams } from "react-router";
import { projects } from "../data";
import { OneShape, OutLink, PayTwice } from "../components/proofs";
import { Arrow, Container, Label, Status } from "../components/ui";
import { KyrierArchitecture, ProjectVisual } from "../components/visuals";
import NotFound from "./NotFound";

export default function Project() {
  const { slug } = useParams();
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) return <NotFound />;
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <>
      <section className="pt-[84px] pb-8 md:pt-[104px] md:pb-12">
        <Container>
          <Link to="/#work" className="nudge inline-flex items-center gap-2 text-[14px]"><Arrow className="rotate-180" /> All work</Link>
          <h1 className="display hero-title mt-7 md:mt-9">{p.name}</h1>
          <div className="mt-5 grid gap-7 md:mt-7 md:grid-cols-12 md:gap-6">
            <p className="lede md:col-span-7">{p.summary}</p>
            <dl className="rows text-[14px] md:col-span-4 md:col-start-9">
              <div className="grid grid-cols-[4.5rem_1fr] gap-3 py-2.5"><dt className="text-muted">Role</dt><dd>{p.role}</dd></div>
              {/^\d{4}$/.test(p.year) && <div className="grid grid-cols-[4.5rem_1fr] gap-3 py-2.5"><dt className="text-muted">Year</dt><dd>{p.year}</dd></div>}
              <div className="grid grid-cols-[4.5rem_1fr] gap-3 py-2.5"><dt className="text-muted">Status</dt><dd><Status value={p.status} /></dd></div>
              {p.url && <div className="grid grid-cols-[4.5rem_1fr] gap-3 py-2.5"><dt className="text-muted">Open</dt><dd><a href={p.url} target="_blank" rel="noopener" className="tlink [overflow-wrap:anywhere]">{p.url.replace("https://", "")}</a></dd></div>}
            </dl>
          </div>
        </Container>
      </section>

      <Container>
        <ProjectVisual p={p} />
        {p.status === "In progress" && <p className="eyebrow mt-4">A product screen drawn in code while the build is in progress.</p>}
      </Container>

      {p.slug === "ajo" && (
        <section className="pt-12 md:pt-16"><Container><PayTwice level={2} /></Container></section>
      )}
      {p.slug === "world-book" && (
        <section className="pt-12 md:pt-16">
          <Container>
            <div className="md:max-w-[58%]">
              <h2 className="display title">Not one pixel moved.</h2>
              <p className="lede mt-4">With its links on and off, not one pixel differs, and the same is true of all 631 pages.</p>
              <div className="mt-6"><Link to="/writing/how-i-built-the-world-book" className="btn btn-line w-full sm:w-auto">How I built it <Arrow /></Link></div>
            </div>
          </Container>
        </section>
      )}
      {p.slug === "kyrier" && (
        <section className="pt-12 md:pt-16">
          <Container>
            <h2 className="display title">Five providers, one shape.</h2>
            <p className="lede mt-4 max-w-[42em]">The code belongs to my employer and stays private, so this shows the shape of the problem. Formats are from each provider's public documentation, and the one shape and the inbox are illustrations, not Kyrier's code.</p>
            <div className="mt-7 md:mt-9"><OneShape /></div>
          </Container>
        </section>
      )}

      {p.results && (
        <section className="pt-12 md:pt-16">
          <Container>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 lg:grid-cols-4">
              {p.results.map(([n, label]) => (
                <div key={label}><dd className="big-number">{n}</dd><dt className="mt-2 max-w-[24ch] text-[14px] leading-snug text-fg-2">{label}</dt></div>
              ))}
            </dl>
          </Container>
        </section>
      )}

      <section className="pt-12 md:pt-16">
        <Container>
          <h2 className="display title">{p.builtTitle}</h2>
          <ol className="rows mt-7 md:mt-9">
            {p.built.map((b) => (
              <li key={b.title} className="grid gap-2 py-5 md:grid-cols-12 md:gap-6">
                <h3 className="display sub md:col-span-5">{b.title}</h3>
                <p className="max-w-[62ch] text-fg-2 md:col-span-7">{b.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {p.slug === "kyrier" && (
        <section className="pt-12 md:pt-16">
          <Container>
            <h2 className="display title">How the parts fit</h2>
            <div className="panel mt-7 overflow-x-auto bg-white p-5 md:mt-9 md:p-10"><KyrierArchitecture /></div>
          </Container>
        </section>
      )}

      {p.hard.length > 0 && (
        <section className="pt-12 md:pt-16">
          <Container>
            <h2 className="display title">What was hard</h2>
            <ul className="rows mt-7 md:mt-9">
              {p.hard.map((h) => (
                <li key={h.title} className="grid gap-2 py-5 md:grid-cols-12 md:gap-6">
                  <h3 className="display sub md:col-span-5">{h.title}</h3>
                  <p className="max-w-[62ch] text-fg-2 md:col-span-7">{h.text}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section className="pt-9 md:pt-12">
        <Container className="grid gap-6 md:grid-cols-12">
          <p className="text-[14px] leading-[1.6] text-muted md:col-span-5">{p.stack.join(" · ")}</p>
          {p.note && <p className="max-w-[62ch] border-l-2 border-fg pl-4 text-fg-2 md:col-span-7">{p.note}</p>}
        </Container>
        {p.url && (
          <Container className="mt-7 grid gap-3 sm:flex">
            <OutLink href={p.url} className="btn">{p.slug === "ajo" ? "Visit Ajo" : p.slug === "kyrier" ? "Visit Kyrier" : "Open it"}</OutLink>
            {p.slug === "ajo" && <OutLink href={`${p.url}/demo`} className="btn btn-line">Open the live demo</OutLink>}
          </Container>
        )}
      </section>

      <section className="mt-12 md:mt-16">
        <Container>
          <Link to={`/work/${next.slug}`} className="group flex items-end justify-between gap-6 border-t border-line py-8 md:py-10">
            <span className="min-w-0"><Label>Next</Label><span className="display title mt-2 block">{next.name}</span></span>
            <span className="nudge mb-2"><Arrow className="size-5!" /></span>
          </Link>
        </Container>
      </section>
    </>
  );
}
