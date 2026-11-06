import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router";
import { capabilities, education, experience, person, projects } from "../data";
import { Mark } from "../components/icons";
import { BookLinks, LiveStatus, OneShape, OutLink, PayTwice, bookLinkCount } from "../components/proofs";
import { Arrow, Container, Label, Status } from "../components/ui";

const project = (slug: string) => projects.find((p) => p.slug === slug)!;
const AJO = project("ajo").url!;
const BOOK = project("world-book").url!;
const line = (n: number, text: string, pair = false) => (
  <span key={text} className={`rise ${pair ? "rise-pair" : ""}`}><span style={{ "--n": n } as CSSProperties}>{text}</span></span>
);
/** A heading that rises line by line as it scrolls into view. */
const Lines = ({ lines }: { lines: string[] }) =>
  lines.map((l, n) => <span key={l} className="rise rise-scroll"><span style={{ "--n": n } as CSSProperties}>{l}</span></span>);

export default function Home() {
  return (
    <>
      <Opening />
      <div id="work" className="scroll-mt-[60px]">
        <AjoChapter />
        <BookChapter />
        <KyrierChapter />
      </div>
      <MoreWork />
      <About />
      <Method />
      <Capabilities />
      <Path />
      <Contact />
    </>
  );
}

function RecordRow({ n, href, out, claim, proof, check }: { n: string; href: string; out?: boolean; claim: string; proof: ReactNode; check: string }) {
  const inner = (
    <>
      <span className="eyebrow pt-[3px]">{n}</span>
      <span className="claim">{claim}</span>
      <span className="proof font-mono text-[12.5px] text-muted">{proof}</span>
      <span className="check nudge">{check} <Arrow out={out} /></span>
    </>
  );
  return out ? <a href={href} target="_blank" rel="noopener">{inner}</a> : <a href={href}>{inner}</a>;
}

function Opening() {
  return (
    <section data-tone="paper" className="flex min-h-svh flex-col pt-[84px] md:pt-[92px]">
      <Container className="flex grow flex-col">
        <h1 aria-label="Don't take my word for it." className="display hero-title">
          <span aria-hidden>
            {line(0, "Don't take")}
            {line(1, "my word", true)}
            <span className="hidden md:inline"> </span>
            {line(2, "for it.", true)}
          </span>
        </h1>
        <div className="settle mt-7 grid md:mt-8 md:mb-7 md:grid-cols-12" style={{ "--d": "480ms" } as CSSProperties}>
          <p className="lede md:col-span-5 md:col-start-8">I'm Joseph, a full-stack engineer in Lagos. I design products and build the systems behind them. Every claim on this page comes with its proof, or tells you why it can't.</p>
        </div>
        <div className="settle record mt-9 mb-6 md:mt-auto md:mb-8" style={{ "--d": "620ms" } as CSSProperties}>
          <RecordRow n="01" href="#ajo" claim="A savings pot pays out exactly once, however many times it's asked." proof="41 of 41 deliberate breaks caught" check="Try to pay twice" />
          <RecordRow n="02" href="#book" claim="A 631-page book took 1,846 links and did not move a pixel." proof="631 of 631 pages identical" check="See the links" />
          <RecordRow n="03" href="#kyrier" claim="Five kinds of email provider become one shape an app can trust." proof="Private code. Here's why, and what I can show." check="See the shape" />
          <RecordRow n="04" href={`${AJO}/demo`} out claim="Ajo is running right now, in five languages." proof={<LiveStatus name="ajo" />} check="Open it" />
        </div>
      </Container>
    </section>
  );
}

function ChapterHead({ n, name, status, title, accent }: { n: string; name: string; status: string; title: string[]; accent?: string }) {
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <Label><span className={accent}>{n} · {name}</span></Label>
        <Label>{status}</Label>
      </div>
      <h2 aria-label={title.join(" ")} className="display ch-title mt-6 md:mt-9"><span aria-hidden><Lines lines={title} /></span></h2>
    </>
  );
}

function Stats({ items }: { items: [string, string][] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-4">
      {items.map(([n, label]) => (
        <div key={label} data-reveal className="flex flex-col-reverse justify-end">
          <dt className="mt-3 max-w-[20ch] text-[15px] leading-snug text-fg-2">{label}</dt>
          <dd className="big-number">{n}</dd>
        </div>
      ))}
    </dl>
  );
}

function AjoChapter() {
  const p = project("ajo");
  return (
    <section id="ajo" data-tone="ink" className="scroll-mt-[60px] py-16 md:py-32">
      <Container>
        <ChapterHead n="01" name="Ajo" status="Live, in test mode" title={["Group savings", "you can check."]} accent="text-ajo" />
        <div className="mt-8 grid gap-7 md:mt-11 md:grid-cols-12">
          <p data-reveal className="lede md:col-span-6">{p.summary}</p>
          <div data-reveal className="flex flex-wrap items-start gap-3 md:col-span-5 md:col-start-8 md:justify-end">
            <OutLink href={`${AJO}/demo`} className="btn">Open the live demo</OutLink>
            <Link to="/work/ajo" className="btn btn-line">How it works <Arrow /></Link>
          </div>
        </div>
        <div data-reveal className="mt-12 md:mt-20"><PayTwice /></div>
        <div className="mt-12 grid items-end gap-5 md:mt-20 md:grid-cols-12 md:gap-6">
          <figure data-reveal className="frame shot md:col-span-9">
            <img src="/img/ajo-statement.webp" width={1600} height={1000} loading="lazy" decoding="async" className="block h-auto w-full" alt="Ajo's statement for a circle: in the pool, paid in, paid out, balanced, and every movement from a ledger no one can edit." />
          </figure>
          <figure data-reveal className="mx-auto w-[64%] md:col-span-3 md:w-full">
            <img src="/img/ajo-circle.webp" width={560} height={1127} loading="lazy" decoding="async" className="phone block h-auto w-full" alt="Ajo on a phone: your name is the only one missing, a Pay button, and the ring of members' names." />
          </figure>
        </div>
        <p className="eyebrow mt-4">Real screens from the live demo, with sample data.</p>
        <div className="mt-14 md:mt-24"><Stats items={p.results!} /></div>
      </Container>
    </section>
  );
}

function BookChapter() {
  const p = project("world-book");
  return (
    <section id="book" data-tone="paper" className="scroll-mt-[60px] py-16 md:py-32">
      <Container>
        <ChapterHead n="02" name="The World Book" status="Live, by request" title={["631 pages. 1,846 links.", "Not one pixel moved."]} />
        <div className="mt-10 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-6">
          <div data-reveal className="md:col-span-6 lg:col-span-5"><BookLinks /></div>
          <div className="md:col-span-5 md:col-start-8 lg:col-span-5 lg:col-start-8">
            <div className="md:sticky md:top-28">
              <p className="lede">A 631-page engineering field guide I wrote, with its own reader. Every link was laid over the finished pages as an invisible area, so the pages themselves never changed.</p>
              <button type="button" data-book-toggle aria-pressed="false" className="btn mt-8 w-full sm:w-auto">
                <span data-book-word>Show the {bookLinkCount} links on this page</span>
              </button>
              <dl className="rows mt-10 font-mono text-[13.5px]">
                <div className="flex justify-between gap-6 py-3"><dt className="text-muted">Pixels changed on this page</dt><dd>0</dd></div>
                <div className="flex justify-between gap-6 py-3"><dt className="text-muted">Pages compared, links on and off</dt><dd>631 of 631</dd></div>
                <div className="flex justify-between gap-6 py-3"><dt className="text-muted">Checks proven by running them</dt><dd>330 of 448</dd></div>
              </dl>
              <p className="mt-4 text-[15px] leading-relaxed text-fg-2">The other 118 checks are marked as not run. A book that claims to be true has to say so.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/writing/how-i-built-the-world-book" className="btn btn-line">How I built it <Arrow /></Link>
                <OutLink href={BOOK}>Ask to read it</OutLink>
              </div>
              <p className="eyebrow mt-6">{p.note}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function KyrierChapter() {
  const p = project("kyrier");
  return (
    <section id="kyrier" data-tone="ink" className="scroll-mt-[60px] py-16 md:py-32">
      <Container>
        <ChapterHead n="03" name="Kyrier" status="At work, Yuniq Technologies" title={["Email, at volume,", "for serious senders."]} accent="text-kyrier" />
        <div className="mt-8 grid gap-7 md:mt-11 md:grid-cols-12">
          <p data-reveal className="lede md:col-span-6">{p.summary}</p>
          <div data-reveal className="md:col-span-5 md:col-start-8">
            <p className="border-l-2 border-kyrier pl-5 text-[16.5px] leading-[1.5]">This is the one chapter you can't check for yourself. The code belongs to my employer and stays private, so I'm showing you the product, and the shape of the problem.</p>
          </div>
        </div>
        <figure data-reveal className="frame shot mt-12 md:mt-20">
          <img src="/img/kyrier-dash.webp" width={1600} height={985} loading="lazy" decoding="async" className="block h-auto w-full" alt="Kyrier's dashboard: emails sent today, deliverability, active accounts, send speed, a performance chart and recent campaigns." />
        </figure>
        <p className="eyebrow mt-4">Kyrier's dashboard, from its public website, with sample data.</p>
        <div data-reveal className="mt-12 md:mt-20"><OneShape /></div>
        <p className="eyebrow mt-4">Formats from each provider's public documentation. The one shape is an illustration, not Kyrier's code.</p>
        <div className="mt-14 md:mt-24"><Stats items={p.results!} /></div>
        <div className="mt-12 md:mt-16"><Link to="/work/kyrier" className="btn">What I built there <Arrow /></Link></div>
      </Container>
    </section>
  );
}

const peek: Record<string, string> = { fransunisoft: "/img/fransunisoft.webp", movieverse: "/img/movieverse.webp", hospital: "/img/hospital.webp" };

function MoreWork() {
  const rest = projects.filter((p) => !["ajo", "world-book", "kyrier"].includes(p.slug));
  return (
    <section data-tone="paper" className="py-16 md:py-32">
      <Container>
        <h2 className="display sec-title"><Lines lines={["More work"]} /></h2>
        <div className="rows mt-10 md:mt-14">
          {rest.map((p) => (
            <Link key={p.slug} to={`/work/${p.slug}`} className="work-row">
              <span className="display text-[clamp(28px,2.9vw,46px)] leading-[1.05]!">{p.name}</span>
              <span className="row-span-2 self-center lg:hidden"><Arrow /></span>
              <span className="text-[15.5px] leading-snug text-fg-2">{p.line}</span>
              <span className="mt-1 lg:mt-0"><Status value={p.status} /></span>
              <span className="nudge hidden justify-self-end lg:block"><Arrow /></span>
              {peek[p.slug] && <img src={peek[p.slug]} alt="" width={1440} height={900} loading="lazy" decoding="async" className="peek shot" />}
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

function About() {
  return (
    <section id="about" data-tone="paper" className="scroll-mt-[60px] pb-16 md:pb-32">
      <Container className="grid gap-8 md:grid-cols-12 md:gap-6">
        <figure data-reveal className="frame w-[72%] md:col-span-3 md:w-full">
          <img src="/img/joseph-portrait.webp" width={368} height={460} loading="lazy" decoding="async" alt={`Portrait of ${person.name}`} className="block h-auto w-full" />
        </figure>
        <div className="md:col-span-8 md:col-start-5">
          <Label>About</Label>
          <h2 className="display sec-title mt-5"><Lines lines={["When something breaks,", "I find the first step", "that failed."]} /></h2>
          <div data-reveal className="mt-8 max-w-[44em] space-y-4 text-[17px] leading-[1.55] text-fg-2 md:mt-11">
            <p>I'm Joseph Chidubem Okafor, with {person.years} years of building for the web. I studied Electronic Engineering at the University of Nigeria, Nsukka, then trained in software engineering at ALX and in full-stack development at PLP Academy.</p>
            <p>I built for clients at Vivvaa Solutions and web applications at Chemical and Allied Products. Today I build the backend of Kyrier at Yuniq Technologies, and work remotely with Oneway on AI-powered retail.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

const rules: [string, string][] = [
  ["Break it on purpose.", "On Ajo, a script breaks each of 41 protections and runs the tests. Every break must make a test fail. Two didn't, so I closed both holes."],
  ["Say what wasn't proven.", "The World Book marks the 118 checks it never ran. If a claim on this site can't be checked, it says so."],
  ["Never trust the browser.", "The server decides what each member owes. The browser only says who is paying, so nobody can pay ₦1 and be marked as paid."],
  ["Assume it runs twice.", "Queues deliver at least once, and webhooks arrive twice. Every job checks before it acts, so a repeat does nothing."],
];

function Method() {
  return (
    <section id="method" data-tone="paper" className="scroll-mt-[60px] pb-16 md:pb-32">
      <Container>
        <h2 className="display sec-title"><Lines lines={["How I keep it true"]} /></h2>
        <ol className="rows mt-10 md:mt-14">
          {rules.map(([title, text], i) => (
            <li key={title} data-reveal className="grid gap-3 py-7 md:grid-cols-12 md:gap-6 md:py-9">
              <span className="eyebrow pt-2 md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display text-[clamp(30px,3.2vw,54px)] leading-[1.04]! md:col-span-6">{title}</h3>
              <p className="text-[16.5px] leading-[1.5] text-fg-2 md:col-span-5">{text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

const tools = ["TypeScript", "Go", "Node.js", "Hono", "React", "Next.js", "Tailwind CSS", "Figma", "PostgreSQL", "Redis", "Drizzle", "Cloudflare Workers", "Docker", "Kubernetes", "Linux", "GitHub Actions"];

function Capabilities() {
  return (
    <section id="capabilities" data-tone="paper" className="pb-16 md:pb-32">
      <Container>
        <div className="grid gap-5 md:grid-cols-12 md:items-end">
          <h2 className="display sec-title md:col-span-7"><Lines lines={["What I bring"]} /></h2>
          <p data-reveal className="lede md:col-span-5">Backend first, full-stack when the product needs it: from the first screen to the last row in the database.</p>
        </div>
        <ul data-reveal className="mt-10 grid grid-cols-4 gap-y-7 border-y border-line py-8 sm:grid-cols-8 md:mt-14 md:py-10">
          {tools.map((t) => (
            <li key={t} className="flex flex-col items-center gap-2.5 text-center">
              <Mark name={t} size={25} hidden />
              <span className="text-[11.5px] leading-tight text-muted md:text-[12.5px]">{t}</span>
            </li>
          ))}
        </ul>
        <div>
          {capabilities.map((c) => (
            <details key={c.title} className="cap border-b border-line">
              <summary>
                <h3 className="text-[19px] leading-snug font-medium tracking-[-0.015em] md:text-[21px]">{c.title}</h3>
                <p className="col-start-1 row-start-2 text-[15.5px] leading-[1.45] text-fg-2 md:col-start-2 md:row-start-1">{c.text}</p>
                <span aria-hidden className="plus row-span-2 md:col-start-3 md:row-span-1" />
              </summary>
              <p className="pb-6 font-mono text-[12.5px] leading-[1.7] text-muted md:ml-[calc((100%-68px)*5/11+24px)] md:pr-11">{c.tools.join(" · ")}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

const logo: Record<string, string> = {
  Oneway: "oneway.png", "Yuniq Technologies": "yuniq.svg", "Chemical and Allied Products Plc (CAP)": "cap.png", "Vivvaa Solutions": "vivvaa.png",
  "University of Nigeria, Nsukka": "unn.png", "ALX Software Engineering": "alx.png", "PLP Academy (Power Learn Project)": "plp.png",
};
const Logo = ({ name }: { name: string }) => (
  <img src={`/img/logos/${logo[name]}`} alt="" width={40} height={40} loading="lazy" className="size-9 object-contain md:size-10" />
);

function Path() {
  const jobs = experience.filter((e) => !e.todo);
  return (
    <section id="path" data-tone="paper" className="scroll-mt-[60px] pb-16 md:pb-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="display sec-title"><Lines lines={["Where I've worked"]} /></h2>
          <a href={person.cv} download className="btn btn-line">Download CV <Arrow down /></a>
        </div>
        <ol className="rows mt-10 md:mt-14">
          {jobs.map((e) => (
            <li key={e.company} data-reveal className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2 py-7 md:grid-cols-12 md:gap-6 md:py-9">
              <span className="row-span-3 pt-1 md:col-span-1 md:row-span-1"><Logo name={e.company} /></span>
              <div className="md:col-span-5">
                <h3 className="display text-[clamp(28px,2.7vw,44px)] leading-[1.06]!">
                  {e.url ? <a href={e.url} target="_blank" rel="noopener" className="tlink tlink-in">{e.company}</a> : e.company}
                </h3>
                <p className="mt-2 text-[15.5px] font-medium">{e.role}</p>
              </div>
              <p className="text-[15.5px] leading-[1.5] text-fg-2 md:col-span-4">{e.text}</p>
              <p className="font-mono text-[13px] text-muted md:col-span-2 md:text-right">{e.period}</p>
            </li>
          ))}
        </ol>
        <h3 className="eyebrow mt-14 md:mt-20">Education</h3>
        <ul className="rows mt-5">
          {education.map((ed) => (
            <li key={ed.name} data-reveal className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 py-5 md:grid-cols-12 md:gap-6">
              <span className="row-span-2 md:col-span-1 md:row-span-1"><Logo name={ed.name} /></span>
              <p className="text-[18px] leading-snug font-medium tracking-[-0.012em] md:col-span-5">{ed.name}</p>
              <p className="text-[15.5px] leading-[1.5] text-fg-2 md:col-span-6">{ed.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function Contact() {
  const socials = [["GitHub", person.links.github], ["LinkedIn", person.links.linkedin], ["X", person.links.x]];
  return (
    <section id="contact" data-tone="ink" className="scroll-mt-[60px] pt-16 pb-16 md:pt-32 md:pb-24">
      <Container>
        <Label>Open to collaboration · Lagos, <span data-clock>--:--</span> WAT</Label>
        <h2 aria-label="Checked? Let's talk." className="display ch-title mt-6 md:mt-9"><span aria-hidden><Lines lines={["Checked?", "Let's talk."]} /></span></h2>
        <p data-reveal className="lede mt-7 max-w-[34em]">If you're building something that has to be right, I'd like to hear about it.</p>
        <a href={`mailto:${person.email}`} className="display mt-10 block text-[clamp(30px,8.1vw,150px)] leading-[1.02] [overflow-wrap:anywhere] md:mt-14"><span className="tlink pb-[0.03em] [background-size:100%_2px]">{person.email}</span></a>
        <div className="mt-10 flex flex-wrap items-center gap-3 md:mt-14">
          <button type="button" data-copy={person.email} className="btn">Copy the address</button>
          <Link to="/resume" className="btn btn-line">Read the CV <Arrow /></Link>
          <span className="ml-1 flex gap-6 text-[15.5px] md:ml-5">
            {socials.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noopener" className="tlink">{label}</a>)}
          </span>
        </div>
      </Container>
    </section>
  );
}
