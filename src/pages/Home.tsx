import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router";
import { capabilities, education, experience, person, projects } from "../data";
import { Mark } from "../components/icons";
import { LiveStatus, OneShape, OutLink, PayTwice } from "../components/proofs";
import { Arrow, Container, Label, Status } from "../components/ui";
import { MacWindow } from "../components/visuals";

const project = (slug: string) => projects.find((p) => p.slug === slug)!;
const AJO = project("ajo").url!;
const BOOK = project("world-book").url!;
const order = (n: number) => ({ "--n": n }) as CSSProperties;
const Lines = ({ lines }: { lines: string[] }) => lines.map((l) => <span key={l} className="block">{l}</span>);

export default function Home() {
  return (
    <>
      <Opening />
      <div id="work" data-nav-section="work">
        <AjoChapter />
        <BookChapter />
        <KyrierChapter />
        <MoreWork />
      </div>
      <About />
      <Method />
      <Capabilities />
      <Path />
      <Contact />
    </>
  );
}

/** One part of the page. Space separates the parts, not lines. */
function Part({ id, nav, children }: { id?: string; nav?: string; children: ReactNode }) {
  return (
    <section id={id} data-nav-section={nav} className="part pt-6 pb-16 md:pt-8 md:pb-32">
      <Container>{children}</Container>
    </section>
  );
}

function RecordRow({ href, out, claim, proof, check }: { href: string; out?: boolean; claim: string; proof: ReactNode; check: string }) {
  const inner = (
    <>
      <span className="claim">{claim}</span>
      <span className="proof">{proof}</span>
      <span className="check nudge">{check} <Arrow out={out} /></span>
    </>
  );
  return out ? <a href={href} target="_blank" rel="noopener">{inner}</a> : <a href={href}>{inner}</a>;
}

/** The real work on the first screen, each whole in its own window: Kyrier's inbox, the Fransunisoft site, and Ajo on a phone. */
function Stage() {
  return (
    <div data-stage className="stage">
      <a href="#kyrier" className="layer layer-kyrier" style={{ "--d": 4, "--i": 0 } as CSSProperties}>
        <span aria-hidden className="mac-bar mac-bar-dark"><i /><i /><i /><span>Kyrier Mail</span></span>
        <img src="/img/kyrier-inbox-dark.webp" width={1418} height={890} alt="Kyrier Mail's inbox" decoding="async" fetchPriority="high" />
      </a>
      <a href="/work/fransunisoft" className="layer layer-site" style={{ "--d": 8, "--i": 1 } as CSSProperties}>
        <span aria-hidden className="mac-bar"><i /><i /><i /><span>fransunisoft.com</span></span>
        <img src="/img/fransunisoft.webp" width={1440} height={900} alt="The Fransunisoft website: Helping African Organizations Transform With AI" decoding="async" />
      </a>
      <a href="#ajo" className="layer layer-ajo" style={{ "--d": 13, "--i": 2 } as CSSProperties}>
        <img src="/img/ajo-phone-home.webp" width={780} height={1688} alt="Ajo on a phone: Efe, you owe ₦10,000 by 10 November" decoding="async" />
      </a>
    </div>
  );
}

function Opening() {
  return (
    <section data-nav-section="" className="pt-[84px] pb-12 md:pt-[112px] md:pb-24">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <h1 className="display hero-title enter">Don't take<br />my word for it.</h1>
            <p className="lede enter mt-5 max-w-[30em] md:mt-6" style={order(1)}>I'm Joseph, a full-stack engineer in Lagos. I architect products, build them end to end, and shape how they look and feel. Every claim on this page comes with its proof, or tells you why it can't.</p>
          </div>
          <Stage />
        </div>
        <div className="record enter mt-9 md:mt-11" style={order(3)}>
          <RecordRow href="#pay" claim="A savings pot pays out exactly once, however many times it's asked." proof="41 of 41 deliberate breaks caught" check="Try to pay twice" />
          <RecordRow href="#links" claim="A 631-page book took 1,846 links and did not move a pixel." proof="631 of 631 pages identical" check="See the links" />
          <RecordRow href="#shape" claim="Five kinds of email provider become one shape an app can trust." proof="Private code. Here's why, and what I can show." check="See the shape" />
          <RecordRow href={AJO} out claim="Ajo is running right now, in five languages." proof={<LiveStatus name="ajo" />} check="Open it" />
        </div>
      </Container>
    </section>
  );
}

function ChapterHead({ name, status, title, accent }: { name: string; status: string; title: string[]; accent?: string }) {
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <Label><span className={accent}>{name}</span></Label>
        <Label>{status}</Label>
      </div>
      <h2 className="display title mt-3"><Lines lines={title} /></h2>
    </>
  );
}

function Stats({ items }: { items: [string, string][] }) {
  const three = items.length === 3;
  return (
    <dl className={three ? "grid gap-y-5 sm:grid-cols-3 sm:gap-x-6" : "grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4"}>
      {items.map(([n, label]) => (
        <div key={label} className={three ? "grid grid-cols-[8.5rem_minmax(0,1fr)] items-baseline gap-x-4 border-b border-line pb-5 sm:flex sm:flex-col-reverse sm:justify-end sm:border-0 sm:pb-0" : "flex flex-col-reverse justify-end"}>
          <dt className={`${three ? "max-w-[34ch]" : "max-w-[24ch]"} text-[14px] leading-snug text-fg-2 ${three ? "col-start-2 row-start-1 sm:mt-2" : "mt-2"}`}>{label}</dt>
          <dd data-count className={`big-number tabular-nums ${three ? "col-start-1 row-start-1" : ""}`}>{n}</dd>
        </div>
      ))}
    </dl>
  );
}

function AjoChapter() {
  const p = project("ajo");
  return (
    <Part id="ajo">
      <ChapterHead name="Ajo" status="Live, in test mode" title={["Group savings", "you can check."]} accent="text-ajo-deep" />
      <div className="mt-5 grid gap-6 md:mt-6 md:grid-cols-12">
        <p className="lede md:col-span-7">{p.summary}</p>
        <div className="grid content-start gap-3 sm:grid-cols-3 md:col-span-4 md:col-start-9 md:grid-cols-1">
          <OutLink href={AJO} className="btn">Visit Ajo</OutLink>
          <OutLink href={`${AJO}/demo`} className="btn btn-line">Open the live demo</OutLink>
          <Link to="/work/ajo" className="btn btn-line">How it works <Arrow /></Link>
        </div>
      </div>
      <div data-reveal className="mt-9 md:mt-12"><PayTwice /></div>
      {/* a computer gets the computer screen with the phone in front of it; a phone gets two whole phone screens, side by side */}
      <div className="duo mt-10 md:mt-14">
        <MacWindow reveal className="foot-left hidden md:block" src="/img/ajo-statement-window.webp" w={1600} h={981} title="Ajo" status="Statement · balanced" alt="Ajo's statement for a circle: in the pool, paid in, paid out, balanced, and every movement from a ledger no one can edit." />
        <figure data-reveal className="duo-phone hidden md:block" style={{ "--rd": "110ms" } as CSSProperties}>
          <img src="/img/ajo-phone-home.webp" width={780} height={1688} loading="lazy" decoding="async" className="phone block h-auto w-full" alt="Ajo on a phone: Efe, you owe ₦10,000 by 10 November, and a Pay button." />
        </figure>
        <div className="duo-pair grid grid-cols-2 gap-4 md:hidden">
          <img data-reveal src="/img/ajo-phone-home.webp" width={780} height={1688} loading="lazy" decoding="async" className="phone block h-auto w-full" alt="Ajo on a phone: Efe, you owe ₦10,000 by 10 November, and a Pay button." />
          <img data-reveal src="/img/ajo-phone-statement.webp" width={780} height={1688} loading="lazy" decoding="async" className="phone block h-auto w-full" style={{ "--rd": "110ms" } as CSSProperties} alt="Ajo's statement on a phone: the pool balanced, and every movement from a ledger no one can edit." />
        </div>
      </div>
      <p className="eyebrow mt-4">Real screens from the live demo, with sample data.</p>
      <div className="mt-9 md:mt-12"><Stats items={p.results!} /></div>
    </Part>
  );
}

function BookChapter() {
  const p = project("world-book");
  return (
    <Part id="book">
      <ChapterHead name="The World Book" status="Live, by request" title={["631 pages. 1,846 links.", "Not one pixel moved."]} />
      {/* every link in the book, drawn from its own PDF by src/graph.ts */}
      <figure id="links" data-graph className="graph mt-8 md:mt-12">
        <canvas role="img" aria-label="Every link in The World Book: its 631 pages along a line, and 1,846 links drawn as arcs from the page each sits on to the page it opens, forward links above the line and back links below." />
        <span data-graph-label hidden aria-live="polite" className="graph-label" />
        <figcaption>
          <span className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 font-mono text-[13px] text-muted tabular-nums"><span>828 forward · 1,006 back · 12 within a page</span><span>631 pages · 26 parts</span></span>
          <span className="eyebrow mt-3 block max-w-[70ch]">Every link in the book, drawn from the page it sits on to the page it opens: forward above the line, back below. The marks underneath show where each part begins. Point at or tap a page to see its own.</span>
        </figcaption>
      </figure>
      <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-6">
          <p className="lede">A 631-page engineering field guide I wrote, with its own reader. Every link was laid over the finished pages as an invisible area, so the pages themselves never changed.</p>
          <p className="mt-4 text-fg-2">The other 118 checks are marked as not run. A book that claims to be true has to say so.</p>
        </div>
        <div className="min-w-0 md:col-span-5 md:col-start-8">
          <dl className="rows text-[14px]">
            <div className="flex justify-between gap-6 py-2"><dt className="text-muted">Pixels changed on this page</dt><dd className="tabular-nums">0</dd></div>
            <div className="flex justify-between gap-6 py-2"><dt className="text-muted">Pages compared, links on and off</dt><dd className="tabular-nums">631 of 631</dd></div>
            <div className="flex justify-between gap-6 py-2"><dt className="text-muted">Checks proven by running them</dt><dd className="tabular-nums">330 of 448</dd></div>
          </dl>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Link to="/writing/how-i-built-the-world-book" className="btn btn-line">How I built it <Arrow /></Link>
            <OutLink href={BOOK} className="btn btn-line">Ask to read it</OutLink>
          </div>
          <p className="eyebrow mt-4">{p.note}</p>
        </div>
      </div>
    </Part>
  );
}

function KyrierChapter() {
  const p = project("kyrier");
  return (
    <Part id="kyrier">
      <ChapterHead name="Kyrier" status="At work, Yuniq Technologies" title={["Email, at volume,", "for serious senders."]} accent="text-kyrier-deep" />
      <div className="mt-5 grid gap-6 md:mt-6 md:grid-cols-12">
        <p className="lede md:col-span-7">{p.summary}</p>
        <p className="border-l-2 border-kyrier pl-4 text-fg-2 md:col-span-4 md:col-start-9">This is the one chapter you can't check for yourself. The code belongs to my employer and stays private, so I'm showing you the product, and the shape of the problem.</p>
      </div>
      <MacWindow reveal className="mt-9 md:mt-12" src="/img/kyrier-inbox.webp" w={1418} h={855} title="Kyrier Mail" status="Inbox · 6 unread" alt="Kyrier Mail: the accounts down the side, the inbox in the middle and an open email on the right." />
      <p className="eyebrow mt-4">Kyrier Mail's inbox, with sample mail.</p>
      <div data-reveal className="mt-9 md:mt-12"><OneShape /></div>
      <p className="eyebrow mt-4">Formats from each provider's public documentation. The one shape and the inbox are illustrations, not Kyrier's code.</p>
      <div className="mt-9 md:mt-12"><Stats items={p.results!} /></div>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 md:max-w-[480px]">
        <OutLink href={p.url!} className="btn">Visit Kyrier</OutLink>
        <Link to="/work/kyrier" className="btn btn-line">What I built there <Arrow /></Link>
      </div>
    </Part>
  );
}

const peek: Record<string, string> = { fransunisoft: "/img/fransunisoft.webp", movieverse: "/img/movieverse.webp", hospital: "/img/hospital.webp" };

function MoreWork() {
  const rest = projects.filter((p) => !["ajo", "world-book", "kyrier"].includes(p.slug));
  return (
    <Part>
      <h2 className="display title">More work</h2>
      <div className="rows isolate mt-7 md:mt-9">
        {rest.map((p) => (
          <Link key={p.slug} to={`/work/${p.slug}`} className="work-row">
            <span className="display sub">{p.name}</span>
            <span className="row-span-2 self-center lg:hidden"><Arrow /></span>
            <span className="text-fg-2 leading-snug">{p.line}</span>
            <span className="mt-1 lg:mt-0"><Status value={p.status} /></span>
            <span className="nudge hidden justify-self-end lg:block"><Arrow /></span>
            {peek[p.slug] && <img src={peek[p.slug]} alt="" width={1440} height={900} loading="lazy" decoding="async" className="peek shot" />}
          </Link>
        ))}
      </div>
    </Part>
  );
}

function About() {
  return (
    <Part id="about" nav="about">
      <div className="grid gap-7 md:grid-cols-12 md:gap-6">
        <figure data-reveal className="frame w-full md:col-span-3">
          <img src={person.photo} width={460} height={460} loading="lazy" decoding="async" alt={`Portrait of ${person.name}`} className="block h-auto w-full" />
        </figure>
        <div className="md:col-span-8 md:col-start-5">
          <Label>About</Label>
          <h2 className="display title mt-3"><Lines lines={["When something breaks,", "I find the first step", "that failed."]} /></h2>
          <div className="mt-5 max-w-[62ch] space-y-4 text-fg-2 md:mt-6">
            <p>I'm Joseph Chidubem Okafor, with {person.years} years of building for the web. I studied Electronic Engineering at the University of Nigeria, Nsukka, then trained in software engineering at ALX and in full-stack development at PLP Academy.</p>
            <p>I built for clients at Vivvaa Solutions and web applications at Chemical and Allied Products. Today I build the backend of Kyrier at Yuniq Technologies, and work remotely with Oneway on AI-powered retail.</p>
          </div>
        </div>
      </div>
    </Part>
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
    <Part id="method" nav="about">
      <h2 className="display title">How I keep it true</h2>
      <div className="mt-8 grid gap-x-14 gap-y-9 md:mt-10 md:grid-cols-2">
        {rules.map(([title, text]) => (
          <div key={title}>
            <h3 className="display sub">{title}</h3>
            <p className="mt-2 max-w-[48ch] text-fg-2">{text}</p>
          </div>
        ))}
      </div>
    </Part>
  );
}

const tools = ["TypeScript", "Go", "Node.js", "Hono", "React", "Next.js", "Tailwind CSS", "PostgreSQL", "Redis", "Drizzle", "Cloudflare Workers", "Docker", "Kubernetes", "Linux", "GitHub Actions", "Vitest"];

function Capabilities() {
  return (
    <Part id="capabilities" nav="about">
      <div className="grid gap-3 md:grid-cols-12 md:items-baseline md:gap-6">
        <h2 className="display title md:col-span-5">What I bring</h2>
        <p className="lede md:col-span-7">Backend first, full-stack when the product needs it: from the first screen to the last row in the database.</p>
      </div>
      <ul className="mt-8 grid grid-cols-4 gap-y-7 sm:grid-cols-8 md:mt-10">
        {tools.map((t) => (
          <li key={t} className="flex flex-col items-center gap-2 text-center">
            <Mark name={t} size={22} hidden />
            <span className="text-[13px] leading-tight text-muted">{t}</span>
          </li>
        ))}
      </ul>
      <div className="isolate mt-9 border-t border-line md:mt-12">
        {capabilities.map((c) => (
          <details key={c.title} className="cap border-b border-line">
            <summary>
              <h3 className="font-medium leading-snug tracking-[-0.008em]">{c.title}</h3>
              <p className="col-start-1 row-start-2 text-fg-2 leading-snug md:col-start-2 md:row-start-1">{c.text}</p>
              <span aria-hidden className="plus row-span-2 md:col-start-3 md:row-span-1" />
            </summary>
            <p className="pb-5 text-[14px] leading-[1.6] text-muted md:ml-[calc((100%-68px)*4/11+24px)] md:pr-11">{c.tools.join(" · ")}</p>
          </details>
        ))}
      </div>
    </Part>
  );
}

const logo: Record<string, string> = {
  Oneway: "oneway.png", "Yuniq Technologies": "yuniq.svg", "Chemical and Allied Products Plc (CAP)": "cap.png", "Vivvaa Solutions": "vivvaa.png",
  "University of Nigeria, Nsukka": "unn.png", "ALX Software Engineering": "alx.png", "PLP Academy (Power Learn Project)": "plp.png",
};
const Logo = ({ name }: { name: string }) => (
  <img src={`/img/logos/${logo[name]}`} alt="" width={40} height={40} loading="lazy" className="size-9 object-contain" />
);

function Path() {
  const jobs = experience.filter((e) => !e.todo);
  return (
    <Part id="path" nav="path">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="display title">Where I've worked</h2>
        <a href={person.cv} download className="btn btn-line w-full sm:w-auto">Download CV <Arrow down /></a>
      </div>
      <ol className="rows mt-7 md:mt-9">
        {jobs.map((e) => (
          <li key={e.company} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 py-5 md:grid-cols-12 md:gap-6">
            <span className="row-span-3 pt-0.5 md:col-span-1 md:row-span-1"><Logo name={e.company} /></span>
            <div className="md:col-span-4">
              <h3 className="display sub">
                {e.url ? <a href={e.url} target="_blank" rel="noopener" className="tlink tlink-in">{e.company}</a> : e.company}
              </h3>
              <p className="mt-1 text-[14px] font-medium">{e.role}</p>
            </div>
            <p className="text-fg-2 md:col-span-5">{e.text}</p>
            <p className="text-[14px] text-muted tabular-nums md:col-span-2 md:text-right">{e.period}</p>
          </li>
        ))}
      </ol>
      <h3 className="eyebrow mt-9 md:mt-12">Education</h3>
      <ul className="rows mt-4">
        {education.map((ed) => (
          <li key={ed.name} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 py-3.5 md:grid-cols-12 md:gap-6">
            <span className="row-span-2 md:col-span-1 md:row-span-1"><Logo name={ed.name} /></span>
            <p className="font-medium leading-snug md:col-span-4">{ed.name}</p>
            <p className="text-fg-2 leading-snug md:col-span-7">{ed.text}</p>
          </li>
        ))}
      </ul>
    </Part>
  );
}

function Contact() {
  const socials = [["GitHub", person.links.github], ["LinkedIn", person.links.linkedin], ["X", person.links.x]];
  return (
    <Part id="contact" nav="contact">
      <div className="grid gap-8 md:grid-cols-12 md:items-end md:gap-6">
        <div className="md:col-span-7">
          <Label>Open to collaboration · Lagos, <span data-clock>--:--</span> WAT</Label>
          <h2 className="display hero-title mt-3"><Lines lines={["Checked?", "Let's talk."]} /></h2>
          <p className="lede mt-5 max-w-[30em]">If you're building something that has to be right, I'd like to hear about it.</p>
        </div>
        <div className="md:col-span-5">
          <a href={`mailto:${person.email}`} className="display sub inline-block [overflow-wrap:anywhere]"><span className="tlink">{person.email}</span></a>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <button type="button" data-copy={person.email} className="btn">Copy the address</button>
            <Link to="/resume" className="btn btn-line">Read the CV <Arrow /></Link>
          </div>
          <div className="mt-5 grid grid-cols-3 text-center text-[14px] sm:flex sm:gap-6 sm:text-left">
            {socials.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noopener" className="justify-self-center"><span className="tlink">{label}</span></a>)}
          </div>
        </div>
      </div>
    </Part>
  );
}
