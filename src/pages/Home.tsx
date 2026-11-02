import type { CSSProperties } from "react";
import { Link } from "react-router";
import { capabilities, education, experience, person, projects } from "../data";
import { Arrow, Container, Label, Rise, Status, delay } from "../components/ui";
import { ProjectVisual, panel } from "../components/visuals";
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
            <p data-fade style={delay(0)} className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-black/[0.04] py-1.5 pr-4 pl-1.5 text-[13px] text-fg-2 backdrop-blur-md">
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
              <a href="#work" data-magnetic className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] hover:bg-[#0077ed] px-5 py-3 text-[14px] font-medium text-white md:px-6 md:py-3.5 md:text-[15px]">View work <Arrow className="rotate-135" /></a>
              <a href={person.cv} download data-magnetic className="inline-flex items-center rounded-full border border-black/15 bg-black/[0.05] px-5 py-3 text-[14px] font-medium backdrop-blur-md md:px-6 md:py-3.5 md:text-[15px]">Download CV</a>
              <span className="ml-2 flex items-center gap-2 text-[13px] text-fg-2"><span className="live-dot size-2 rounded-full bg-live" />Open to roles and freelance</span>
            </div>
          </div>

          <div data-fade style={delay(0.4)} data-slides className="min-w-0">
            <div className="overflow-hidden rounded-[18px] border border-black/12 bg-raised shadow-[0_1px_2px_rgb(0_0_0/0.04),0_30px_70px_-40px_rgb(0_0_0/0.25)] md:rounded-[24px]">
              <div className="flex items-center gap-2 border-b border-black/8 px-4 py-3">
                <span className="size-2.5 rounded-full bg-black/15" /><span className="size-2.5 rounded-full bg-black/15" /><span className="size-2.5 rounded-full bg-black/15" />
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
              <div className="flex shrink-0 items-center gap-0.5 sm:gap-1" aria-label="Projects">
                {slides.map((sl, i) => <button key={sl.slug} type="button" data-slide-dot={i} aria-label={`Show ${sl.name}`} aria-pressed={i === 0} className="group grid h-6 min-w-6 place-items-center"><span className="h-1.5 w-1.5 rounded-full bg-black/25 transition-[width,background-color] duration-500 group-aria-pressed:w-5 group-aria-pressed:bg-accent sm:w-6 sm:bg-black/15 sm:group-aria-pressed:w-10" /></button>)}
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
              <Link to={`/work/${p.slug}`} data-cursor-label="View" data-stack-inner className="group relative grid origin-top overflow-hidden rounded-[20px] border border-line-strong md:rounded-[24px] bg-raised shadow-[0_-12px_40px_-28px_rgb(0_0_0/0.18)] md:h-[min(500px,calc(100svh-150px))] md:grid-cols-[0.9fr_1.1fr]">
                <div className={`flex flex-col justify-between gap-5 p-5 md:gap-8 md:p-10 ${panel[p.slug]}`}>
                  <div className="flex items-center justify-between font-mono text-[11px] text-muted md:text-[12px]"><span>{two(i + 1)} / {two(projects.length)}</span><Status value={p.status} /></div>
                  <div>
                    <h3 className={`text-[24px] leading-[1.05] md:text-[clamp(32px,3.2vw,44px)] md:leading-[1] ${display}`}>{p.name}</h3>
                    <p className="mt-2 max-w-[40ch] text-[14px] leading-relaxed text-fg-2 md:mt-5 md:text-[17px]">{p.line}</p>
                  </div>
                  <div className="flex items-end justify-between gap-6">
                    <p className="max-w-[34ch] font-mono text-[11px] leading-relaxed text-fg-2 md:text-[13px]">{p.stack.slice(0, 5).join(" · ")}</p>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-black/10 bg-white/70 transition-colors duration-300 group-hover:border-[#0071e3] group-hover:bg-[#0071e3] group-hover:text-white"><Arrow /></span>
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

// About: a large portrait beside the story, the facts in one quiet row, the article as a plain link
function About() {
  const facts = [["Based in", "Lagos, Nigeria"], ["Experience", `${person.years} years`], ["Focus", "Backend, cloud, data"], ["Studied", "Electronic Eng., UNN"]];
  return (
    <section id="about" className="later py-14 md:py-24">
      <Container>
      {/* a sand sheet, one step darker than the Experience ivory */}
      <div className="grid gap-10 rounded-[28px] bg-[#f5f5f7] px-5 py-8 text-[#1d1d1f] md:grid-cols-12 md:gap-12 md:rounded-[36px] md:p-10 lg:gap-16 lg:p-12">
        <figure data-reveal className="relative md:col-span-5 md:self-center">
          <img src={person.photo} alt={`Portrait of ${person.name}`} width={460} height={460} loading="lazy" className="aspect-[4/5] w-full rounded-[24px] object-cover object-[72%_40%] md:rounded-[28px]" />
          <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-bg/70 px-4 py-3 text-[13px] text-fg backdrop-blur-xl">
            <span className="flex items-center gap-2.5"><span className="live-dot size-2 shrink-0 rounded-full bg-live" />Open to roles and freelance</span>
            <span className="font-mono text-[12px] text-fg-2">Lagos <span data-clock>--:--</span></span>
          </figcaption>
        </figure>
        <div className="md:col-span-7 md:self-center">
          <div data-reveal><p className="flex items-center gap-2.5 font-mono text-[12px] tracking-[0.08em] text-[#68686d] uppercase"><span aria-hidden className="h-px w-5 bg-accent" />About</p><h2 className={`mt-5 text-[28px] leading-[1.05] md:text-[clamp(40px,4.8vw,64px)] md:leading-[1] ${display}`}>From circuits to the <span className="serif">cloud</span></h2></div>
          <div data-reveal className="mt-6 max-w-[60ch] space-y-4 text-[15px] leading-relaxed text-[#424245] md:mt-8 md:space-y-5 md:text-[17px]">
            <p>I'm Joseph, a full-stack engineer in Lagos with {person.years} years of building for the web. I studied Electronic Engineering at the University of Nigeria, Nsukka, then trained in software engineering at ALX and in full-stack development at PLP Academy.</p>
            <p>I worked on Community Shield at International Justice Mission, built web applications at Chemical and Allied Products (CAP), and today I build the backend of Kyrier at Yuniq Technologies.</p>
            <p>When something breaks, I trace it to the first step that fails and fix the cause, not the symptom.</p>
          </div>
          <dl data-reveal className="mt-8 grid grid-cols-2 gap-y-5 border-t border-black/10 pt-6 sm:grid-cols-4 md:mt-10">
            {facts.map(([k, v]) => <div key={k} className="pr-4"><dt className="text-[12px] text-[#68686d]">{k}</dt><dd className="mt-1 text-[14px] leading-snug text-[#1d1d1f] md:text-[15px]">{v}</dd></div>)}
          </dl>
          <Link to={`/writing/${articles[0].slug}`} data-reveal className="group mt-8 flex items-center justify-between gap-6 border-t border-black/10 pt-6">
            <span><span className="block font-mono text-[11px] tracking-[0.08em] text-[#68686d] uppercase">Writing · {articles[0].minutes} min read</span><span className="mt-1.5 block text-[17px] font-medium tracking-[-0.02em] group-hover:text-accent md:text-[19px]">{articles[0].title}</span></span>
            <Arrow className="size-4 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </div>
      </Container>
    </section>
  );
}

// the tools shown at a glance (all of them appear again in the areas below and in the CV)
const tools = ["TypeScript", "Go", "Node.js", "Hono", "React", "Next.js", "Tailwind CSS", "Figma", "PostgreSQL", "Redis", "Drizzle", "Cloudflare Workers", "Docker", "Kubernetes", "Linux", "GitHub Actions"];

// Capabilities: the tools as one clean row of logos, then the areas as an editorial grid with thin dividers
function Capabilities() {
  return (
    <section id="capabilities" className="later py-14 md:py-24">
      <Container>
        <div data-reveal className="grid gap-5 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7"><Label>Capabilities</Label><h2 className={`mt-5 text-[28px] leading-[1.05] md:text-[clamp(40px,4.8vw,64px)] md:leading-[1] ${display}`}>What I bring to a <span className="serif">team</span></h2></div>
          <p className="max-w-[40ch] text-[15px] leading-relaxed text-fg-2 md:col-span-5 md:text-[16px]">Backend first, full-stack when the product needs it: from the first screen to the last row in the database.</p>
        </div>

        <ul data-reveal className="mt-10 grid grid-cols-4 gap-y-7 rounded-[28px] bg-[#f5f5f7] px-3 py-8 sm:grid-cols-8 md:mt-14 md:rounded-[36px] md:px-6 md:py-10">
          {tools.map((t) => (
            <li key={t} className="group flex flex-col items-center gap-2.5 text-center">
              <span className="text-fg-2 transition-colors duration-300 group-hover:text-fg"><Mark name={t} size={26} hidden /></span>
              <span className="text-[11px] leading-tight text-muted transition-colors duration-300 group-hover:text-fg-2 md:text-[12px]">{t}</span>
            </li>
          ))}
        </ul>

        <ol className="mt-6 grid gap-x-12 md:mt-8 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <li key={c.title} data-reveal className={`border-b border-line py-7 md:py-9 ${i === capabilities.length - 1 ? "md:col-span-2 lg:col-span-3" : ""}`}>
              <div className="flex items-center gap-3">
                <span className="text-accent"><AreaIcon title={c.title} className="size-[22px]" /></span>
                <span className="font-mono text-[11px] text-muted">{two(i + 1)}</span>
              </div>
              <h3 className="mt-4 text-[18px] font-medium tracking-[-0.02em] md:text-[21px]">{c.title}</h3>
              <p className="mt-2 max-w-[62ch] text-[14px] leading-relaxed text-fg-2 md:text-[15px]">{c.text}</p>
              <p className="mt-3 max-w-[90ch] text-[12.5px] leading-relaxed text-muted">{c.tools.join(" · ")}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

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
      <div className="grid gap-10 rounded-[28px] bg-[#f5f5f7] px-5 py-12 text-[#1d1d1f] md:rounded-[36px] md:px-12 md:py-16 lg:grid-cols-12 lg:gap-16 lg:px-16 lg:py-20">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="flex items-center gap-2.5 font-mono text-[12px] tracking-[0.08em] text-[#68686d] uppercase"><span aria-hidden className="h-px w-5 bg-accent" />Experience</p>
            <h2 className={`mt-5 text-[30px] leading-[1.05] md:text-[clamp(40px,4.4vw,60px)] md:leading-[1] ${display}`}>Where I have <span className="serif">worked</span></h2>
            <p className="mt-5 max-w-[34ch] text-[15px] leading-relaxed text-[#424245] md:text-[16px]">{person.years} years across a global non-profit, a listed manufacturer and a product company.</p>
            <a href={person.cv} download className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#0071e3] px-5 py-3 text-[14px] font-medium text-white hover:bg-[#0077ed]">Download CV <Arrow className="rotate-135" /></a>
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
                    <span className="flex items-center gap-2 font-mono text-[12px] text-[#68686d] md:text-[13px]">{i === 0 && <span className="size-1.5 rounded-full bg-[#15803d]" />}{e.period}</span>
                  </div>
                  <p className="mt-1 text-[14px] font-medium text-[#bf4800] md:text-[15px]">{e.role}</p>
                  <p className="mt-3 max-w-[60ch] text-[14px] leading-relaxed text-[#424245] md:text-[16px]">{e.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-14 flex items-center gap-2.5 font-mono text-[12px] tracking-[0.08em] text-[#68686d] uppercase md:mt-20"><span aria-hidden className="h-px w-5 bg-accent" />Education</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {education.map((ed) => (
              <li key={ed.name} data-reveal className="rounded-2xl border border-black/10 bg-white/60 p-5">
                <Logo name={ed.name} />
                <h3 className="mt-4 text-[15px] leading-snug font-medium tracking-[-0.015em]">{ed.name}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#424245]">{ed.text}</p>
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
      <div aria-hidden className="absolute -bottom-48 left-1/2 -z-10 h-[560px] w-[1200px] -translate-x-1/2 rounded-full hidden" />
      <Container>
        <Label>Contact</Label>
        <h2 data-reveal className="mt-5 text-[32px] leading-[1.05] font-medium tracking-[-0.04em] md:mt-8 md:text-[clamp(44px,5.2vw,80px)] md:leading-[1.02] md:tracking-[-0.045em]">Have something<br />worth <span className="serif">building?</span></h2>
        <div data-reveal className="mt-9 flex flex-col gap-6 border-t border-line pt-7 md:mt-14 md:gap-8 md:pt-10 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[420px] text-[15px] leading-relaxed text-fg-2 md:text-[18px]">Open to full-time roles and freelance projects. Email is the best way to reach me.</p>
          <div className="grid gap-1 sm:flex sm:items-center sm:gap-3">
            <a href={`mailto:${person.email}`} data-magnetic className="rounded-full bg-[#0071e3] hover:bg-[#0077ed] px-6 py-3 text-center text-[15px] font-medium text-white md:px-7 md:py-4 md:text-[16px]">{person.email}</a>
            <button type="button" data-copy={person.email} aria-live="polite" className="rounded-full px-6 py-3 text-[15px] font-medium text-accent transition-colors active:bg-black/5 sm:border sm:border-line-strong sm:font-normal sm:text-fg-2 sm:hover:text-fg md:py-4">Copy email</button>
          </div>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-x-10 gap-y-3 text-[14px] sm:flex sm:flex-wrap md:mt-12 md:text-[15px]">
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
