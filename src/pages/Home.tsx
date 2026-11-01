import type { CSSProperties } from "react";
import { Link } from "react-router";
import { capabilities, education, experience, person, projects } from "../data";
import { Arrow, Container, Label, Reveal, Status } from "../components/ui";
import { ProjectVisual } from "../components/visuals";
import { Mark } from "../components/icons";

const delay = (d: number) => ({ "--d": `${d}s` }) as CSSProperties;

function Hero() {
  return (
    <section className="pt-40 pb-28 md:pt-52 md:pb-36">
      <Container>
        <div className="arrive flex items-center gap-3" style={delay(0)}>
          <img src="/img/joseph-avatar.webp" alt="" width={144} height={144} className="size-9 rounded-full object-cover ring-1 ring-line-strong" />
          <p className="text-[15px] text-fg-2">{person.name} <span className="text-muted">· {person.role}</span></p>
        </div>
        <h1 className="arrive mt-10 max-w-[15ch] text-[clamp(44px,7.2vw,92px)] leading-[1.02] font-medium tracking-[-0.045em]" style={delay(0.06)}>
          I design products and build the <span className="serif text-[1.08em]">systems</span> behind them.
        </h1>
        <p className="arrive mt-9 max-w-[580px] text-[18px] leading-relaxed text-fg-2 md:text-[19px]" style={delay(0.14)}>
          {person.years} years of shipping for the web. Today I build the backend of Kyrier, a unified email platform at Yuniq Technologies, on services that run on Cloudflare Workers and Node from one codebase.
        </p>
        <div className="arrive mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-[15px]" style={delay(0.22)}>
          <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 font-medium text-bg transition-opacity hover:opacity-85">Selected work</a>
          <a href={`mailto:${person.email}`} className="ulink text-fg-2 hover:text-fg">{person.email}</a>
          <a href="/resume" className="ulink text-fg-2 hover:text-fg">Résumé</a>
          <span className="inline-flex items-center gap-2.5 text-muted"><span className="live-dot size-2 rounded-full bg-live" />{person.city} · <span data-clock>--:--</span></span>
        </div>
      </Container>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="border-t border-line py-24 md:py-32">
      <Container>
        <Reveal className="mb-14 flex items-end justify-between gap-6 md:mb-20">
          <div><Label>Selected work</Label><h2 className="mt-4 text-[clamp(32px,4.4vw,52px)] leading-[1.05] font-medium tracking-[-0.035em]">Things I have built</h2></div>
          <span className="font-mono text-[13px] text-muted">{String(projects.length).padStart(2, "0")}</span>
        </Reveal>
        <ol className="space-y-24 md:space-y-32">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.slug}>
              <Link to={`/work/${p.slug}`} className="group grid items-center gap-8 md:grid-cols-12 md:gap-12">
                <div className={`md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}><ProjectVisual p={p} priority={i === 0} /></div>
                <div className={`md:col-span-5 ${i % 2 ? "md:order-1" : ""}`}>
                  <div className="flex items-center gap-4 font-mono text-[12px] text-muted"><span>{String(i + 1).padStart(2, "0")}</span><span className="h-px w-8 bg-line-strong" /><span>{p.year}</span></div>
                  <h3 className="mt-5 text-[34px] leading-tight font-medium tracking-[-0.03em]">{p.name}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-fg-2">{p.line}</p>
                  <dl className="mt-7 space-y-2.5 border-t border-line pt-6 text-[14px]">
                    <div className="flex gap-4"><dt className="w-16 shrink-0 text-muted">Role</dt><dd className="text-fg-2">{p.role}</dd></div>
                    <div className="flex gap-4"><dt className="w-16 shrink-0 text-muted">Status</dt><dd><Status value={p.status} /></dd></div>
                  </dl>
                  <span className="mt-8 inline-flex items-center gap-2 text-[15px] font-medium transition-colors group-hover:text-accent">Read the case study <Arrow className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="border-t border-line py-24 md:py-32">
      <Container className="grid gap-12 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-4">
          <Label>About</Label>
          <img src={person.photo} alt={`Portrait of ${person.name}`} width={460} height={460} loading="lazy" className="mt-6 aspect-[4/5] w-full max-w-[320px] rounded-[18px] object-cover object-[72%_50%] ring-1 ring-line" />
        </Reveal>
        <Reveal className="md:col-span-8 md:pt-10" delay={0.08}>
          <h2 className="text-[clamp(28px,3.6vw,42px)] leading-[1.15] font-medium tracking-[-0.03em]">I like owning a feature from the first screen to the last row in the database.</h2>
          <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-fg-2">
            <p>I'm Joseph, a full-stack engineer in Lagos. I design in Figma, build interfaces in React, and spend most of my days on the backend: APIs, data, queues, and services at the edge.</p>
            <p>I trained in software engineering at ALX, from C and memory up to Python, Linux and DevOps, and in full-stack development at PLP Academy. At Yuniq Technologies I build the backend of Kyrier on Cloudflare Workers and Node.</p>
            <p>When something breaks, I find the first step that fails and fix the cause, not the symptom. I also write down how things really work: The World Book is the 631-page field guide I use on every project.</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function Experience() {
  const jobs = experience.filter((e) => !e.todo);
  return (
    <section id="experience" className="border-t border-line py-24 md:py-32">
      <Container>
        <Reveal><Label>Experience</Label></Reveal>
        <ul className="mt-10">
          {jobs.map((e) => (
            <Reveal as="li" key={e.company} className="grid gap-3 border-t border-line py-8 md:grid-cols-12 md:gap-8">
              <p className="font-mono text-[13px] text-muted md:col-span-3 md:pt-1">{e.period}</p>
              <div className="md:col-span-9">
                <h3 className="text-[20px] font-medium tracking-[-0.015em]">{e.role} <span className="text-muted">· {e.company}</span></h3>
                <p className="mt-3 max-w-[640px] leading-relaxed text-fg-2">{e.text}</p>
                {e.stack.length > 0 && <p className="mt-4 font-mono text-[12px] text-muted">{e.stack.join("  ·  ")}</p>}
              </div>
            </Reveal>
          ))}
          {education.map((ed) => (
            <Reveal as="li" key={ed.name} className="grid gap-3 border-t border-line py-8 md:grid-cols-12 md:gap-8">
              <p className="font-mono text-[13px] text-muted md:col-span-3 md:pt-1">Education</p>
              <div className="md:col-span-9"><h3 className="text-[20px] font-medium tracking-[-0.015em]">{ed.name}</h3><p className="mt-2 text-fg-2">{ed.text}</p></div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function Capabilities() {
  // the core card and the last card span two columns, so seven cards fill three full rows
  const wide = (i: number) => (i === 0 || i === capabilities.length - 1 ? "lg:col-span-2" : "");
  return (
    <section id="capabilities" className="border-t border-line py-24 md:py-32">
      <Container>
        <Reveal className="mb-14 max-w-[640px]"><Label>Capabilities</Label><h2 className="mt-4 text-[clamp(32px,4.4vw,52px)] leading-[1.05] font-medium tracking-[-0.035em]">What I bring to a team</h2></Reveal>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <Reveal as="article" key={c.title} delay={(i % 3) * 0.05} className={`flex flex-col rounded-[20px] border border-line bg-raised p-7 transition-colors duration-300 hover:border-line-strong ${wide(i)}`}>
              <div className="flex items-center gap-3.5 text-muted">{c.marks.map((m) => <Mark key={m} name={m} />)}</div>
              <h3 className="mt-7 text-[19px] font-medium tracking-[-0.015em]">{c.title}</h3>
              <p className="mt-2 max-w-[46ch] text-[15px] leading-relaxed text-fg-2">{c.text}</p>
              <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1.5 pt-7 font-mono text-[12px] text-muted">{c.tools.map((t) => <li key={t}>{t}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="border-t border-line py-28 md:py-40">
      <Container>
        <Reveal>
          <Label>Contact</Label>
          <h2 className="mt-6 max-w-[14ch] text-[clamp(40px,6.4vw,84px)] leading-[1.02] font-medium tracking-[-0.045em]">Have something worth <span className="serif">building?</span></h2>
          <p className="mt-8 max-w-[520px] text-[18px] leading-relaxed text-fg-2">I'm open to new opportunities and select projects. The best way to reach me is email; I reply to every message.</p>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <a href={`mailto:${person.email}`} className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3.5 text-[16px] font-medium text-bg transition-opacity hover:opacity-85">{person.email}</a>
            <a href={person.cv} download className="rounded-full border border-line-strong px-5 py-3.5 text-[15px] text-fg-2 transition-colors hover:border-fg-2 hover:text-fg">Download CV</a>
            <button type="button" data-copy={person.email} className="rounded-full border border-line-strong px-5 py-3.5 text-[15px] text-fg-2 transition-colors hover:border-fg-2 hover:text-fg">Copy email</button>
          </div>
          <ul className="mt-14 flex flex-wrap gap-x-10 gap-y-4 text-[15px]">
            {[["GitHub", person.links.github], ["LinkedIn", person.links.linkedin], ["X", person.links.x]].map(([label, href]) => (
              <li key={label}><a href={href} target="_blank" rel="me noopener" className="group inline-flex items-center gap-1.5 text-fg-2 hover:text-fg"><span className="ulink">{label}</span><Arrow className="opacity-60" /></a></li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

export default function Home() {
  return (<><Hero /><Work /><About /><Experience /><Capabilities /><Contact /></>);
}
