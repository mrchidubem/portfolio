import { Link, useParams } from "react-router";
import { projects } from "../data";
import { Arrow, Container, Label, Reveal, Rise, Status, delay } from "../components/ui";
import { KyrierArchitecture, ProjectVisual, glow } from "../components/visuals";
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
      <section className="relative isolate overflow-hidden pt-24 pb-10 md:pt-44 md:pb-16">
        <div aria-hidden className={`absolute inset-x-0 top-0 -z-10 h-[90%] ${glow[p.slug]}`} />
        <Container>
          <div data-fade style={delay(0)} className="flex items-center justify-between gap-6 text-[14px]">
            <Link to="/#work" className="ulink text-muted hover:text-fg">← All work</Link>
            <span className="font-mono text-[12px] text-muted">{String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
          </div>
          <h1 aria-label={p.name} className="mt-8 text-[40px] leading-[0.95] font-medium tracking-[-0.045em] md:mt-12 md:text-[clamp(56px,8vw,112px)] md:tracking-[-0.055em]"><Rise text={p.name} /></h1>
          <p data-fade style={delay(0.45)} className="mt-5 max-w-[720px] text-[16px] leading-relaxed text-fg-2 md:mt-8 md:text-[20px]">{p.summary}</p>
          <dl data-fade style={delay(0.55)} className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 text-[13px] md:mt-12 md:pt-8 md:text-[14px] lg:grid-cols-4">
            <div><dt className="text-muted">Role</dt><dd className="mt-2 text-fg-2">{p.role}</dd></div>
            <div><dt className="text-muted">Year</dt><dd className="mt-2 text-fg-2">{p.year}</dd></div>
            <div><dt className="text-muted">Status</dt><dd className="mt-2"><Status value={p.status} /></dd></div>
            <div><dt className="text-muted">{p.url ? "Live" : "Stack"}</dt><dd className="mt-2 text-fg-2">{p.url ? <a href={p.url} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 hover:text-fg"><span className="ulink">{p.url.replace("https://", "")}</span><Arrow /></a> : p.stack.slice(0, 3).join(", ")}</dd></div>
          </dl>
        </Container>
      </section>

      <Container>
        <div data-fade style={delay(0.65)} className="group"><ProjectVisual p={p} priority /></div>
        {concept && <p className="mt-4 font-mono text-[12px] text-muted">Product screens designed in code while the build is in progress.</p>}
      </Container>

      {p.results && (
        <section className="pt-14 md:pt-24">
          <Container>
            <Reveal><Label>Results</Label></Reveal>
            <dl className="mt-8 grid grid-cols-2 gap-y-10 border-t border-line pt-10 lg:grid-cols-4">
              {p.results.map(([n, label], k) => (
                <Reveal key={label} delay={k * 0.05}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="text-[clamp(40px,5vw,64px)] leading-none font-medium tracking-[-0.045em]"><span className="sr-only">{n}</span><span aria-hidden data-count>{n}</span></dd>
                  <p aria-hidden className="mt-3 max-w-[16ch] text-[14px] text-fg-2">{label}</p>
                </Reveal>
              ))}
            </dl>
          </Container>
        </section>
      )}

      <section className="py-14 md:py-28">
        <Container className="grid gap-10 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-4"><Label>{p.builtTitle}</Label></Reveal>
          <ol className="md:col-span-8">
            {p.built.map((b, n) => (
              <Reveal as="li" key={b.title} className="grid grid-cols-[3rem_1fr] gap-2 border-t border-line py-8 first:border-t-0 first:pt-0">
                <span className="font-mono text-[13px] text-muted">{String(n + 1).padStart(2, "0")}</span>
                <div><h2 className="text-[17px] font-medium tracking-[-0.015em] md:text-[22px] md:tracking-[-0.02em]">{b.title}</h2><p className="mt-2 leading-relaxed text-fg-2">{b.text}</p></div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {p.slug === "kyrier" && (
        <section className="border-t border-line py-14 md:py-28">
          <Container>
            <Reveal className="max-w-[720px]"><Label>Architecture</Label><h2 className="mt-5 text-[clamp(32px,4.4vw,56px)] leading-[1.05] font-medium tracking-[-0.04em]">One codebase, two runtimes, <span className="serif">three services.</span></h2></Reveal>
            <Reveal className="mt-12 overflow-x-auto rounded-[24px] border border-line bg-[#0d0d15] p-6 md:p-12"><KyrierArchitecture /></Reveal>
          </Container>
        </section>
      )}

      <section className="border-t border-line py-14 md:py-28">
        <Container className="grid gap-10 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-4"><Label>Hard problems</Label></Reveal>
          <div className="space-y-10 md:col-span-8">
            {p.hard.map((h) => (
              <Reveal key={h.title}><h2 className="text-[17px] font-medium tracking-[-0.015em] md:text-[22px] md:tracking-[-0.02em]">{h.title}</h2><p className="mt-2 max-w-[620px] leading-relaxed text-fg-2">{h.text}</p></Reveal>
            ))}
            <Reveal><p className="font-mono text-[12px] leading-relaxed text-muted">Stack: {p.stack.join(" · ")}</p></Reveal>
            {p.note && <Reveal><p className="max-w-[620px] border-l border-accent pl-4 text-[15px] leading-relaxed text-fg-2">{p.note}</p></Reveal>}
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden border-t border-line py-14 md:py-28">
        <div aria-hidden className={`absolute inset-x-0 bottom-0 -z-10 h-full rotate-180 opacity-70 ${glow[next.slug]}`} />
        <Container>
          <Link to={`/work/${next.slug}`} data-cursor-label="Next" className="group flex items-end justify-between gap-6">
            <div><Label>Next project</Label><p className="mt-5 text-[clamp(48px,8vw,112px)] leading-[0.92] font-medium tracking-[-0.055em] transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-3">{next.name}</p></div>
            <span className="mb-2 grid size-14 shrink-0 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:bg-fg group-hover:text-bg"><Arrow className="size-5" /></span>
          </Link>
        </Container>
      </section>
    </>
  );
}
