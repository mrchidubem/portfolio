import type { CSSProperties } from "react";
import { Link, useParams } from "react-router";
import { projects } from "../data";
import { BookLinks, OneShape, OutLink, PayTwice, bookLinkCount } from "../components/proofs";
import { Arrow, Container, Label, Status } from "../components/ui";
import { KyrierArchitecture, ProjectVisual } from "../components/visuals";
import NotFound from "./NotFound";

export default function Project() {
  const { slug } = useParams();
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) return <NotFound />;
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const two = (n: number) => String(n).padStart(2, "0");

  return (
    <>
      <section className="pt-[84px] pb-10 md:pt-[108px] md:pb-16">
        <Container>
          <div className="flex items-baseline justify-between gap-6">
            <Link to="/#work" className="inline-flex items-center gap-2 text-[15px]"><Arrow className="rotate-180" /> All work</Link>
            <Label>{two(i + 1)} of {two(projects.length)}</Label>
          </div>
          <h1 className="display ch-title mt-10 md:mt-16"><span className="rise"><span>{p.name}</span></span></h1>
          <div className="settle mt-7 grid gap-8 md:mt-11 md:grid-cols-12" style={{ "--d": "260ms" } as CSSProperties}>
            <p className="lede md:col-span-7">{p.summary}</p>
            <dl className="rows font-mono text-[13px] md:col-span-4 md:col-start-9">
              <div className="grid grid-cols-[5rem_1fr] gap-3 py-3"><dt className="text-muted">Role</dt><dd>{p.role}</dd></div>
              {/^\d{4}$/.test(p.year) && <div className="grid grid-cols-[5rem_1fr] gap-3 py-3"><dt className="text-muted">Year</dt><dd>{p.year}</dd></div>}
              <div className="grid grid-cols-[5rem_1fr] gap-3 py-3"><dt className="text-muted">Status</dt><dd><Status value={p.status} /></dd></div>
              {p.url && <div className="grid grid-cols-[5rem_1fr] gap-3 py-3"><dt className="text-muted">Open</dt><dd><a href={p.url} target="_blank" rel="noopener" className="tlink [overflow-wrap:anywhere]">{p.url.replace("https://", "")}</a></dd></div>}
            </dl>
          </div>
        </Container>
      </section>

      <Container>
        <div className="settle" style={{ "--d": "380ms" } as CSSProperties}><ProjectVisual p={p} /></div>
        {p.status === "In progress" && <p className="eyebrow mt-4">A product screen designed in code while the build is in progress.</p>}
      </Container>

      {p.slug === "ajo" && (
        <section className="pt-14 md:pt-24"><Container><PayTwice level={2} /></Container></section>
      )}
      {p.slug === "world-book" && (
        <section className="pt-14 md:pt-24">
          <Container className="grid gap-10 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-5"><BookLinks /></div>
            <div className="md:col-span-5 md:col-start-8">
              <h2 className="display sec-title">Not one pixel moved.</h2>
              <p className="lede mt-6">This is page 12. With its links on and off, not one pixel differs, and the same is true of all 631 pages.</p>
              <button type="button" data-book-toggle aria-pressed="false" className="btn mt-8 w-full sm:w-auto"><span data-book-word>Show the {bookLinkCount} links on this page</span></button>
              <div className="mt-3"><Link to="/writing/how-i-built-the-world-book" className="btn btn-line w-full sm:w-auto">How I built it <Arrow /></Link></div>
            </div>
          </Container>
        </section>
      )}
      {p.slug === "kyrier" && (
        <section className="pt-14 md:pt-24">
          <Container>
            <div className="on-dark bg-kyrier p-5 sm:p-8 lg:p-11">
              <h2 className="display sec-title">Five providers, one shape.</h2>
              <p className="lede mt-5 max-w-[42em] text-white/90!">The code belongs to my employer and stays private, so this shows the shape of the problem. Formats are from each provider's public documentation, and the one shape is an illustration, not Kyrier's code.</p>
              <div className="mt-8 md:mt-11"><OneShape /></div>
            </div>
          </Container>
        </section>
      )}

      {p.results && (
        <section className="pt-14 md:pt-24">
          <Container>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-9 border-t border-fg pt-9 lg:grid-cols-4">
              {p.results.map(([n, label]) => (
                <div key={label} data-reveal><dd className="big-number">{n}</dd><dt className="mt-3 max-w-[20ch] text-[15px] leading-snug text-fg-2">{label}</dt></div>
              ))}
            </dl>
          </Container>
        </section>
      )}

      <section className="pt-14 md:pt-24">
        <Container>
          <h2 data-reveal className="display sec-title">{p.builtTitle}</h2>
          <ol className="rows mt-8 md:mt-12">
            {p.built.map((b, n) => (
              <li key={b.title} data-reveal className="grid gap-2 py-6 md:grid-cols-12 md:gap-6 md:py-8">
                <span className="eyebrow pt-1 md:col-span-1">{two(n + 1)}</span>
                <h3 className="text-[20px] leading-snug font-medium tracking-[-0.015em] md:col-span-5 md:text-[22px]">{b.title}</h3>
                <p className="text-[16px] leading-[1.5] text-fg-2 md:col-span-6">{b.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {p.slug === "kyrier" && (
        <section className="pt-14 md:pt-24">
          <Container>
            <h2 data-reveal className="display sec-title">How the parts fit</h2>
            <div data-reveal className="mt-8 overflow-x-auto border border-line bg-white p-5 md:mt-12 md:p-12"><KyrierArchitecture /></div>
          </Container>
        </section>
      )}

      {p.hard.length > 0 && (
        <section className="pt-14 md:pt-24">
          <Container>
            <h2 data-reveal className="display sec-title">What was hard</h2>
            <ul className="rows mt-8 md:mt-12">
              {p.hard.map((h) => (
                <li key={h.title} data-reveal className="grid gap-2 py-6 md:grid-cols-12 md:gap-6 md:py-8">
                  <h3 className="text-[20px] leading-snug font-medium tracking-[-0.015em] md:col-span-5 md:col-start-2 md:text-[22px]">{h.title}</h3>
                  <p className="text-[16px] leading-[1.5] text-fg-2 md:col-span-6">{h.text}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section className="pt-10 md:pt-14">
        <Container className="grid gap-6 md:grid-cols-12">
          <p className="font-mono text-[12.5px] leading-[1.6] text-muted md:col-span-5 md:col-start-2">{p.stack.join(" · ")}</p>
          {p.note && <p className="border-l-2 border-fg pl-5 text-[16px] leading-[1.5] text-fg-2 md:col-span-6">{p.note}</p>}
        </Container>
        {p.url && <Container className="mt-8"><OutLink href={p.slug === "ajo" ? `${p.url}/demo` : p.url} className="btn">{p.slug === "ajo" ? "Open the live demo" : "Open it"}</OutLink></Container>}
      </section>

      <section className="mt-16 border-t border-fg md:mt-28">
        <Container>
          <Link to={`/work/${next.slug}`} className="flex items-end justify-between gap-6 py-10 md:py-16">
            <span className="min-w-0"><Label>Next</Label><span className="display ch-title mt-4 block">{next.name}</span></span>
            <Arrow className="mb-[2vw] size-[clamp(24px,3vw,44px)]!" />
          </Link>
        </Container>
      </section>
    </>
  );
}
