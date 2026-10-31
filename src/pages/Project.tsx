import type { CSSProperties } from "react";
import { Link, useParams } from "react-router";
import { projects } from "../data";
import { Arrow, Container, Label, Reveal, Status } from "../components/ui";
import { KyrierArchitecture, ProjectVisual } from "../components/visuals";
import NotFound from "./NotFound";

export default function Project() {
  const { slug } = useParams();
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) return <NotFound />;
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const concept = p.status === "In progress";

  return (
    <>
      <section className="pt-36 pb-16 md:pt-44">
        <Container>
          <Link to="/#work" className="ulink text-[14px] text-muted hover:text-fg">← All work</Link>
          <h1 className="arrive mt-10 text-[clamp(48px,8vw,104px)] leading-[0.98] font-medium tracking-[-0.05em]">{p.name}</h1>
          <p className="arrive mt-8 max-w-[720px] text-[19px] leading-relaxed text-fg-2 md:text-[21px]" style={{ "--d": "0.08s" } as CSSProperties}>{p.summary}</p>
          <dl className="arrive mt-12 grid gap-6 border-t border-line pt-8 text-[14px] sm:grid-cols-2 lg:grid-cols-4" style={{ "--d": "0.14s" } as CSSProperties}>
            <div><dt className="text-muted">Role</dt><dd className="mt-2 text-fg-2">{p.role}</dd></div>
            <div><dt className="text-muted">Year</dt><dd className="mt-2 text-fg-2">{p.year}</dd></div>
            <div><dt className="text-muted">Status</dt><dd className="mt-2"><Status value={p.status} /></dd></div>
            <div><dt className="text-muted">{p.url ? "Live" : "Stack"}</dt><dd className="mt-2 text-fg-2">{p.url ? <a href={p.url} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 hover:text-fg"><span className="ulink">{p.url.replace("https://", "")}</span><Arrow /></a> : p.stack.slice(0, 3).join(", ")}</dd></div>
          </dl>
        </Container>
      </section>

      <Container>
        <Reveal className="group"><ProjectVisual p={p} priority /></Reveal>
        {concept && <p className="mt-4 font-mono text-[12px] text-muted">Product screens designed in code while the build is in progress.</p>}
      </Container>

      {p.results && (
        <section className="pt-20 md:pt-28">
          <Container>
            <Reveal><Label>Results</Label></Reveal>
            <dl className="mt-8 grid grid-cols-2 gap-y-10 border-t border-line pt-10 lg:grid-cols-4">
              {p.results.map(([n, label], k) => (
                <Reveal key={label} delay={k * 0.05}><dt className="sr-only">{label}</dt><dd className="text-[clamp(36px,4.6vw,56px)] leading-none font-medium tracking-[-0.04em]">{n}</dd><p aria-hidden className="mt-3 max-w-[16ch] text-[14px] text-fg-2">{label}</p></Reveal>
              ))}
            </dl>
          </Container>
        </section>
      )}

      <section className="py-24 md:py-32">
        <Container className="grid gap-10 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-4"><Label>{p.builtTitle}</Label></Reveal>
          <ol className="md:col-span-8">
            {p.built.map((b, n) => (
              <Reveal as="li" key={b.title} delay={n * 0.04} className="grid grid-cols-[3rem_1fr] gap-2 border-t border-line py-7 first:border-t-0 first:pt-0">
                <span className="font-mono text-[13px] text-muted">{String(n + 1).padStart(2, "0")}</span>
                <div><h2 className="text-[20px] font-medium tracking-[-0.015em]">{b.title}</h2><p className="mt-2 leading-relaxed text-fg-2">{b.text}</p></div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {p.slug === "kyrier" && (
        <section className="border-t border-line py-24 md:py-32">
          <Container>
            <Reveal className="max-w-[640px]"><Label>Architecture</Label><h2 className="mt-4 text-[clamp(28px,3.6vw,40px)] leading-[1.15] font-medium tracking-[-0.03em]">One codebase, two runtimes, three services.</h2></Reveal>
            <Reveal className="mt-12 overflow-x-auto rounded-[20px] border border-line bg-raised p-6 md:p-12"><KyrierArchitecture /></Reveal>
          </Container>
        </section>
      )}

      <section className="border-t border-line py-24 md:py-32">
        <Container className="grid gap-10 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-4"><Label>Hard problems</Label></Reveal>
          <div className="space-y-10 md:col-span-8">
            {p.hard.map((h, n) => (
              <Reveal key={h.title} delay={n * 0.04}><h2 className="text-[20px] font-medium tracking-[-0.015em]">{h.title}</h2><p className="mt-2 max-w-[620px] leading-relaxed text-fg-2">{h.text}</p></Reveal>
            ))}
            <Reveal><p className="font-mono text-[12px] leading-relaxed text-muted">Stack: {p.stack.join(" · ")}</p></Reveal>
            {p.note && <Reveal><p className="max-w-[620px] border-l border-accent pl-4 text-[15px] leading-relaxed text-fg-2">{p.note}</p></Reveal>}
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-20 md:py-28">
        <Container>
          <Link to={`/work/${next.slug}`} className="group flex items-end justify-between gap-6">
            <div><Label>Next project</Label><p className="mt-4 text-[clamp(40px,6vw,72px)] leading-none font-medium tracking-[-0.045em] transition-colors group-hover:text-accent">{next.name}</p></div>
            <Arrow className="mb-3 size-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </Container>
      </section>
    </>
  );
}
