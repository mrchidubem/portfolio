import type { CSSProperties } from "react";
import { Link } from "react-router";
import { capabilities, education, experience, person, projects } from "../data";
import { Arrow, Container, Label, Rise, Status, delay } from "../components/ui";
import { ProjectVisual } from "../components/visuals";
import { AreaIcon, Mark } from "../components/icons";
import { articles } from "../articles";

const display = "font-medium tracking-[-0.05em]";
const two = (n: number) => String(n).padStart(2, "0");

// the showcase: one real project at a time, crossfading (client.ts turns the slides)
const slides = [
  { slug: "kyrier", name: "Kyrier", line: "Unified email platform", img: "kyrier-signin", w: 1190, h: 814 },
  { slug: "world-book", name: "The World Book", line: "631-page engineering field guide", img: "worldbook-reader-1440", w: 1440, h: 900 },
  { slug: "fransunisoft", name: "Fransunisoft", line: "AI venture studio website", img: "fransunisoft", w: 1440, h: 900 },
  { slug: "movieverse", name: "MovieVerse", line: "Movie discovery app", img: "movieverse", w: 1440, h: 900 },
  { slug: "hospital", name: "Hospital Management System", line: "Healthcare platform", img: "hospital", w: 1440, h: 900 },
  { slug: "ajo", name: "Ajo", line: "Group savings with a ledger · in progress", img: "", w: 0, h: 0 },
  { slug: "beacon", name: "Beacon", line: "Uptime monitoring and status pages · in progress", img: "", w: 0, h: 0 },
];

function Hero() {
  return (
    <section data-hero className="relative isolate flex min-h-svh flex-col overflow-hidden">
      <div aria-hidden className="glow absolute inset-0 -z-20 overflow-hidden"><span className="a" /><span className="b" /><span className="c" /></div>
      <canvas data-aurora aria-hidden className="absolute inset-0 -z-10 size-full" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-bg" />

      <Container className="flex flex-1 flex-col justify-center pt-24 pb-28 md:pt-28 md:pb-16">
        <div data-hero-inner className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
          <div>
            <p data-fade style={delay(0)} className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pr-4 pl-1.5 text-[13px] text-fg-2 backdrop-blur-md">
              <img src="/img/joseph-avatar.webp" alt="" width={144} height={144} className="size-7 rounded-full object-cover" />
              <span className="hidden text-fg sm:inline">{person.name}</span><span className="hidden text-muted sm:inline">·</span><span><span className="text-fg sm:text-fg-2">{person.role}</span>, Lagos</span>
            </p>
            <h1 aria-label="I design products and build the systems behind them." className="mt-5 text-[34px] leading-[1.08] font-medium tracking-[-0.04em] md:mt-7 md:text-[clamp(44px,5.2vw,80px)] md:leading-[1.04] md:tracking-[-0.045em]">
              <Rise text="I design products and build the" /> <Rise text="systems" start={26} className="serif" /> <Rise text="behind them." start={33} />
            </h1>
            <p data-fade style={delay(0.5)} className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-fg-2 md:mt-7 md:text-[18px]">
              Full-stack engineer with {person.years} years of building for the web. Today I build the backend of Kyrier at Yuniq Technologies, on Cloudflare Workers and Node.
            </p>
            <div data-fade style={delay(0.6)} className="mt-8 flex flex-wrap items-center gap-3 md:mt-9">
              <a href="#work" data-magnetic className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-[14px] font-medium text-bg md:px-6 md:py-3.5 md:text-[15px]">View work <Arrow className="rotate-135" /></a>
              <a href={person.cv} download data-magnetic className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 text-[14px] font-medium backdrop-blur-md md:px-6 md:py-3.5 md:text-[15px]">Download CV</a>
              <span className="ml-2 flex items-center gap-2 text-[13px] text-fg-2"><span className="live-dot size-2 rounded-full bg-live" />Open to roles and freelance</span>
            </div>
          </div>

          <div data-fade style={delay(0.4)} data-slides className="min-w-0">
            <div className="overflow-hidden rounded-[18px] border border-white/12 bg-raised shadow-[0_50px_120px_-40px_rgb(0_0_0/0.95)] md:rounded-[24px]">
              <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
                <span className="size-2.5 rounded-full bg-white/15" /><span className="size-2.5 rounded-full bg-white/15" /><span className="size-2.5 rounded-full bg-white/15" />
                <span data-slide-name className="ml-3 truncate font-mono text-[12px] text-muted">{slides[0].name}</span>
              </div>
              <div className="relative aspect-[16/10] bg-surface">
                {slides.map((sl, i) => sl.img ? (
                  <img key={sl.slug} data-slide={i} src={`/img/${sl.img}.webp`} alt={`${sl.name}: ${sl.line}`} width={sl.w} height={sl.h} loading={i ? "lazy" : "eager"} decoding="async"
                    className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-1000 ${i ? "opacity-0" : "opacity-100"}`} />
                ) : (
                  // projects still being built show their designed product screens
                  <div key={sl.slug} data-slide={i} className={`absolute inset-0 transition-opacity duration-1000 ${i ? "opacity-0" : "opacity-100"}`}>
                    <ProjectVisual p={projects.find((x) => x.slug === sl.slug)!} fill />
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-5 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <Link data-slide-link to={`/work/${slides[0].slug}`} className="group min-w-0">
                <span data-slide-title className="block truncate text-[15px] font-medium md:text-[16px]">{slides[0].name}</span>
                <span data-slide-line className="block truncate text-[13px] text-muted md:text-[14px] group-hover:text-fg-2">{slides[0].line} · View case study</span>
              </Link>
              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2" aria-label="Projects">
                {slides.map((sl, i) => <button key={sl.slug} type="button" data-slide-dot={i} aria-label={`Show ${sl.name}`} aria-pressed={i === 0} className="h-1.5 w-1.5 rounded-full bg-white/25 transition-[width,background-color] duration-500 aria-pressed:w-5 aria-pressed:bg-accent sm:w-6 sm:bg-white/15 sm:aria-pressed:w-10" />)}
              </div>
            </div>
            <script type="application/json" data-slide-data dangerouslySetInnerHTML={{ __html: JSON.stringify(slides.map(({ slug, name, line }) => ({ slug, name, line }))) }} />
          </div>
        </div>
      </Container>
    </section>
  );
}

// The statement lights up word by word as it scrolls past (index.css): each word gets its own slice of the
// scroll, from --a to --b. *word* is set in the serif.
const statement = "I like owning a feature from the first screen in *Figma* to the last row in the *database,* and making it fast, safe and simple to change.";

function Statement() {
  const words = statement.split(" ");
  const slice = 34 / words.length;
  return (
    <section className="py-12 md:py-24">
      <Container>
        <Label>How I work</Label>
        <p data-words className={`mt-5 md:mt-8 max-w-[21ch] text-[24px] leading-[1.15] md:text-[clamp(32px,3.6vw,48px)] md:leading-[1.1] ${display}`}>
          {words.map((w, i) => (
            <span key={i} className={`word ${w.startsWith("*") ? "serif" : ""}`} style={{ "--a": `${(18 + i * slice).toFixed(2)}%`, "--b": `${(18 + (i + 1.6) * slice).toFixed(2)}%` } as CSSProperties}>
              {w.replaceAll("*", "")}{" "}
            </span>
          ))}
        </p>
      </Container>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="later pt-8 pb-16 md:pt-12 md:pb-24">
      <Container>
        <div data-reveal className="mb-6 flex items-end justify-between gap-6 md:mb-14">
          <div><Label>Selected work · 2026</Label><h2 className={`mt-5 text-[28px] leading-[1.05] md:text-[clamp(40px,4.8vw,64px)] md:leading-[1] ${display}`}>Recent <span className="serif">projects</span></h2></div>
          <span className="pb-2 font-mono text-[13px] text-muted">({two(projects.length)})</span>
        </div>
        {/* Each card sticks a little lower than the one before, so they stack like a deck as you scroll.
            A card's own scroll timeline is --s{i}; the card before it shrinks back along it (index.css). */}
        <div data-stacks>
          {projects.map((p, i) => (
            <article key={p.slug} data-stack data-next={i < projects.length - 1 ? "" : undefined} className="sticky mb-5 md:mb-8"
              style={{ top: `${88 + i * 14}px`, ...(i > 0 && { "--self": `--s${i}` }), ...(i < projects.length - 1 && { "--next": `--s${i + 1}` }) } as CSSProperties}>
              <Link to={`/work/${p.slug}`} data-cursor-label="View" data-stack-inner className="group relative grid origin-top overflow-hidden rounded-[20px] border border-line-strong md:rounded-[24px] bg-raised shadow-[0_-24px_70px_-30px_rgb(0_0_0/0.95)] md:h-[min(500px,calc(100svh-150px))] md:grid-cols-[0.9fr_1.1fr]">
                <div className="flex flex-col justify-between gap-5 p-5 md:gap-8 md:p-10">
                  <div className="flex items-center justify-between font-mono text-[11px] text-muted md:text-[12px]"><span>{two(i + 1)} / {two(projects.length)}</span><Status value={p.status} /></div>
                  <div>
                    <h3 className={`text-[24px] leading-[1.05] md:text-[clamp(32px,3.2vw,44px)] md:leading-[1] ${display}`}>{p.name}</h3>
                    <p className="mt-2 max-w-[40ch] text-[14px] leading-relaxed text-fg-2 md:mt-5 md:text-[17px]">{p.line}</p>
                  </div>
                  <div className="flex items-end justify-between gap-6">
                    <p className="max-w-[34ch] font-mono text-[11px] leading-relaxed text-fg-2/80 md:text-[13px]">{p.stack.slice(0, 5).join(" · ")}</p>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:bg-fg group-hover:text-bg"><Arrow /></span>
                  </div>
                </div>
                <div className="relative -order-1 aspect-[16/10] overflow-hidden md:order-none md:aspect-auto"><ProjectVisual p={p} fill /></div>
                <span data-shade aria-hidden className="pointer-events-none absolute inset-0 z-10 bg-bg opacity-0" />
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function About() {
  const facts = [["Based in", person.city], ["Experience", `${person.years} years`], ["Focus", "Backend, cloud and data"], ["Studied", "Electronic Engineering, UNN"]];
  return (
    <section id="about" className="later py-12 md:py-24">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div data-reveal className="overflow-hidden rounded-[20px] border border-line-strong bg-raised md:rounded-[24px] lg:sticky lg:top-28">
            <img src={person.photo} alt={`Portrait of ${person.name}`} width={460} height={460} loading="lazy" className="aspect-[16/10] w-full object-cover object-[72%_25%] lg:hidden" />
            <div className="flex items-center gap-4 border-b border-line p-4 md:p-6">
              <img src="/img/joseph-avatar.webp" alt="" width={144} height={144} loading="lazy" className="hidden size-14 rounded-full object-cover ring-1 ring-line-strong lg:block" />
              <div><p className="text-[15px] font-medium md:text-[17px]">{person.name}</p><p className="text-[13px] text-fg-2 md:text-[14px]">{person.role}</p></div>
            </div>
            <dl className="grid grid-cols-2">
              {facts.map(([k, v], i) => (
                <div key={k} className={`p-4 md:p-6 ${i % 2 === 0 ? "border-r border-line" : ""} ${i < 2 ? "border-b border-line" : ""}`}><dt className="text-[12px] text-muted md:text-[13px]">{k}</dt><dd className="mt-1 text-[14px] leading-snug md:mt-1.5 md:text-[15px]">{v}</dd></div>
              ))}
            </dl>
            <div className="flex items-center justify-between gap-4 border-t border-line p-4 text-[13px] md:p-6 md:text-[14px]">
              <span className="flex items-center gap-2.5 text-fg-2"><span className="live-dot size-2 shrink-0 rounded-full bg-live" />Open to roles and freelance</span>
              <span className="font-mono text-[13px] whitespace-nowrap text-muted">Lagos <span data-clock>--:--</span></span>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div data-reveal><Label>About</Label><h2 className={`mt-5 text-[28px] leading-[1.05] md:text-[clamp(40px,4.8vw,64px)] md:leading-[1] ${display}`}>From circuits to the <span className="serif">cloud</span></h2></div>
          <div data-reveal className="mt-5 max-w-[60ch] space-y-4 text-[15px] leading-relaxed text-fg-2 md:mt-8 md:space-y-5 md:text-[17px]">
            <p>I'm Joseph, a full-stack engineer in Lagos with {person.years} years of building for the web. I studied Electronic Engineering at the University of Nigeria, Nsukka, then trained in software engineering at ALX and in full-stack development at PLP Academy.</p>
            <p>I worked on Community Shield at International Justice Mission, built web applications at Chemical and Allied Products (CAP), and today I build the backend of Kyrier at Yuniq Technologies.</p>
            <p>When something breaks, I trace it to the first step that fails and fix the cause, not the symptom. And I write down what I learn: <Link to="/work/world-book" className="ulink text-fg">The World Book</Link>, my 631-page field guide, holds 448 checks, 330 of them proven by running them live.</p>
          </div>
          <Link to={`/writing/${articles[0].slug}`} data-reveal className="group mt-6 flex items-center justify-between gap-4 rounded-[20px] border border-line bg-raised p-4 md:mt-10 md:gap-6 md:rounded-[24px] md:p-6 transition-colors hover:border-line-strong">
            <span><span className="block font-mono text-[12px] tracking-[0.08em] text-muted uppercase">Writing · {articles[0].minutes} min read</span><span className="mt-1.5 block text-[17px] font-medium tracking-[-0.02em] md:mt-2 md:text-[20px]">{articles[0].title}</span><span className="mt-1 block text-[14px] leading-relaxed text-fg-2">{articles[0].dek}</span></span>
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line-strong transition-colors group-hover:bg-fg group-hover:text-bg"><Arrow /></span>
          </Link>
        </div>
      </Container>
    </section>
  );
}

// the tools shown at a glance (all of them appear again, with the rest, in the cards below and in the CV)
const tools = ["TypeScript", "Go", "Node.js", "Hono", "React", "Next.js", "Tailwind CSS", "Figma", "PostgreSQL", "Redis", "Drizzle", "Cloudflare Workers", "Docker", "Kubernetes", "Linux", "GitHub Actions"];

function Capabilities() {
  // the first card is a feature card across the row (text left, tools right); the other six sit in even rows
  const span = (i: number) => (i === 0 ? "md:col-span-2 lg:col-span-3" : "");
  const wide = (i: number) => (i === 0 ? "md:grid md:grid-cols-2 md:gap-x-10" : "");
  const side = (i: number) => (i === 0 ? "md:col-start-2 md:row-span-2 md:row-start-2 md:self-center md:pt-0" : "");
  return (
    <section id="capabilities" className="later py-10 md:py-20">
      <Container>
        <div data-reveal className="mb-7 md:mb-16"><Label>Capabilities</Label><h2 className={`mt-5 text-[28px] leading-[1.05] md:text-[clamp(40px,4.8vw,64px)] md:leading-[1] ${display}`}>What I bring to a <span className="serif">team</span></h2></div>
        {/* every main tool at a glance: nothing moves, nothing to wait for */}
        <div data-reveal>
          <Label className="mb-5">Tools I work with</Label>
          <ul className="grid grid-cols-4 gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-8 md:rounded-[24px]">
            {tools.map((t) => (
              <li key={t} className="group flex flex-col items-center justify-center gap-3 bg-raised px-1.5 py-6 text-center transition-colors duration-300 hover:bg-surface md:py-8">
                <span className="text-fg-2 transition-colors duration-300 group-hover:text-fg"><Mark name={t} size={28} hidden /></span>
                <span className="text-[12px] leading-tight text-muted transition-colors duration-300 group-hover:text-fg-2">{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-3 grid gap-3 md:mt-4 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <article key={c.title} data-reveal data-spot className={`spot-card flex flex-col rounded-[18px] border border-line bg-raised p-5 md:rounded-[24px] md:p-8 ${span(i)} ${wide(i)}`}>
              <div className={`flex items-center justify-between ${i === 0 ? "md:col-span-2" : ""}`}>
                <span className="grid size-12 place-items-center rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/25 to-violet/10 text-accent shadow-[0_0_28px_-8px_rgb(255_138_76/0.6)]"><AreaIcon title={c.title} /></span>
                <span aria-hidden className="pointer-events-none absolute -top-2 right-4 text-[72px] leading-none font-semibold tracking-[-0.05em] text-white/[0.035] md:text-[96px]">{two(i + 1)}</span>
              </div>
              <h3 className="mt-5 text-[18px] font-medium tracking-[-0.02em] md:mt-10 md:text-[24px] md:tracking-[-0.025em]">{c.title}</h3>
              <p className="mt-1.5 max-w-[46ch] text-[14px] leading-relaxed text-fg-2 md:mt-2 md:text-[15px]">{c.text}</p>
              <ul className={`mt-auto flex flex-wrap content-start gap-1.5 pt-5 md:gap-2 md:pt-8 ${side(i)}`}>{c.tools.map((t) => <li key={t} className="rounded-full border border-line bg-white/[0.02] px-2.5 py-0.5 text-[11px] text-fg-2 md:px-3 md:py-1 md:text-[12px]">{t}</li>)}</ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

// "International Justice Mission (IJM)" -> IJM, "Yuniq Technologies" -> YT, "University of Nigeria, Nsukka" -> UNN
const badge = (s: string) => s.match(/\(([A-Z]{2,})\)/)?.[1] ?? (/^[A-Z]{2,}\b/.test(s) ? s.split(" ")[0] : s.split(/[\s,]+/).filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).join("").slice(0, 3));

// each organisation's own logo (public/img/logos)
const logo: Record<string, string> = {
  "Yuniq Technologies": "yuniq.svg", "Chemical and Allied Products Plc (CAP)": "cap.png", "International Justice Mission (IJM)": "ijm.png",
  "University of Nigeria, Nsukka": "unn.png", "ALX Software Engineering": "alx.png", "PLP Academy (Power Learn Project)": "plp.png",
};
const Logo = ({ name }: { name: string }) => (
  <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl border border-black/10 bg-white md:size-14">
    <img src={`/img/logos/${logo[name]}`} alt="" width={40} height={40} loading="lazy" className="size-8 object-contain md:size-9" />
  </span>
);

// Experience and education in a warm ivory band: a change of colour, like an editorial page, and each place's real logo
function Experience() {
  const jobs = experience.filter((e) => !e.todo);
  return (
    <section id="experience" className="later py-10 md:py-20">
      {/* an ivory sheet floating on the dark page, with the same rounded corners as every other card */}
      <Container>
      <div className="grid gap-10 rounded-[28px] bg-[#ece7dd] px-5 py-12 text-[#0b0b12] shadow-[0_40px_100px_-40px_rgb(0_0_0/0.9)] md:rounded-[36px] md:px-12 md:py-16 lg:grid-cols-12 lg:gap-16 lg:px-16 lg:py-20">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="flex items-center gap-2.5 font-mono text-[12px] tracking-[0.08em] text-[#5b5868] uppercase"><span aria-hidden className="h-px w-5 bg-[#c2410c]" />Experience</p>
            <h2 className={`mt-5 text-[30px] leading-[1.05] md:text-[clamp(40px,4.4vw,60px)] md:leading-[1] ${display}`}>Where I have <span className="serif">worked</span></h2>
            <p className="mt-5 max-w-[34ch] text-[15px] leading-relaxed text-[#3d3a48] md:text-[16px]">{person.years} years across a global non-profit, a listed manufacturer and a product company.</p>
            <a href={person.cv} download className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#0b0b12] px-5 py-3 text-[14px] font-medium text-[#f2efe8]">Download CV <Arrow className="rotate-135" /></a>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ol>
            {jobs.map((e, i) => (
              <li key={e.company} data-reveal className="grid grid-cols-[auto_1fr] gap-x-5 border-t border-black/10 py-7 first:border-t-0 first:pt-0 md:gap-x-7 md:py-9">
                <Logo name={e.company} />
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="text-[20px] leading-tight font-medium tracking-[-0.025em] md:text-[26px]">{e.company}</h3>
                    <span className="flex items-center gap-2 font-mono text-[12px] text-[#5b5868] md:text-[13px]">{i === 0 && <span className="size-1.5 rounded-full bg-[#15803d]" />}{e.period}</span>
                  </div>
                  <p className="mt-1 text-[14px] font-medium text-[#c2410c] md:text-[15px]">{e.role}</p>
                  <p className="mt-3 max-w-[60ch] text-[14px] leading-relaxed text-[#3d3a48] md:text-[16px]">{e.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-14 flex items-center gap-2.5 font-mono text-[12px] tracking-[0.08em] text-[#5b5868] uppercase md:mt-20"><span aria-hidden className="h-px w-5 bg-[#c2410c]" />Education</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {education.map((ed) => (
              <li key={ed.name} data-reveal className="rounded-2xl border border-black/10 bg-white/60 p-5">
                <Logo name={ed.name} />
                <h3 className="mt-4 text-[15px] leading-snug font-medium tracking-[-0.015em]">{ed.name}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#3d3a48]">{ed.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      </Container>
    </section>
  );
}

function Contact() {
  const socials = [["GitHub", person.links.github], ["LinkedIn", person.links.linkedin], ["X", person.links.x], ["Résumé", "/resume"]];
  return (
    <section id="contact" className="later relative isolate overflow-hidden pt-12 pb-12 [contain-intrinsic-size:auto_900px] md:pt-24 md:pb-20">
      <div aria-hidden className="absolute -bottom-48 left-1/2 -z-10 h-[560px] w-[1200px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(139_108_255/0.26),rgb(255_138_76/0.10)_55%,transparent)] blur-2xl" />
      <Container>
        <Label>Contact</Label>
        <h2 data-reveal className="mt-5 text-[32px] leading-[1.05] font-medium tracking-[-0.04em] md:mt-8 md:text-[clamp(44px,5.2vw,80px)] md:leading-[1.02] md:tracking-[-0.045em]">Have something<br />worth <span className="serif">building?</span></h2>
        <div data-reveal className="mt-14 flex flex-col gap-8 border-t border-line pt-10 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[420px] text-[15px] leading-relaxed text-fg-2 md:text-[18px]">Open to full-time roles and freelance projects. Email is the best way to reach me.</p>
          <div className="grid gap-3 sm:flex sm:items-center">
            <a href={`mailto:${person.email}`} data-magnetic className="rounded-full bg-fg px-6 py-3.5 text-center text-[15px] font-medium text-bg md:px-7 md:py-4 md:text-[16px]">{person.email}</a>
            <button type="button" data-copy={person.email} aria-live="polite" className="rounded-full border border-line-strong px-6 py-3.5 text-[14px] text-fg-2 md:py-4 md:text-[15px] transition-colors hover:text-fg">Copy email</button>
          </div>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-x-10 gap-y-3 text-[14px] sm:flex sm:flex-wrap md:mt-12 md:text-[15px]">
          {socials.map(([label, href]) => (
            <li key={label}><a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "me noopener" } : {})} className="group inline-flex items-center gap-1.5 text-fg-2 hover:text-fg"><span className="ulink">{label}</span><Arrow className="opacity-60" /></a></li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero /><Statement /><Work /><About /><Capabilities /><Experience /><Contact />
    </>
  );
}
