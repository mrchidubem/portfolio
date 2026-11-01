// The home page on phones, built like a native app: a top bar, a profile card with quick actions, then cards,
// icon tiles and list rows. Text 13/15/17/22/30 px, 16 px margins, 16 px corners, 24 px between blocks.
// (Tablets and desktops get the cinematic page in Home.tsx; each layout is hidden on the other's screens.)
import type { ReactNode } from "react";
import { Link } from "react-router";
import { capabilities, education, experience, person, projects } from "../data";
import { AreaIcon, Mark } from "../components/icons";
import { Icon, icon } from "../components/layout";
import { ProjectVisual } from "../components/visuals";
import { articles } from "../articles";
import { delay } from "../components/ui";

const tools = ["TypeScript", "Go", "Node.js", "Hono", "React", "Next.js", "Tailwind CSS", "Figma", "PostgreSQL", "Redis", "Drizzle", "Cloudflare Workers", "Docker", "Kubernetes", "Linux", "GitHub Actions"];
// "International Justice Mission (IJM)" → IJM, "Yuniq Technologies" → YT, "University of Nigeria, Nsukka" → UNN
const badge = (s: string) => s.match(/\(([A-Z]{2,})\)/)?.[1] ?? (/^[A-Z]{2,}\b/.test(s) ? s.split(" ")[0] : s.split(/[\s,]+/).filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).join("").slice(0, 3));

function Title({ children, id, note }: { children: string; id?: string; note?: string }) {
  return <h2 id={id} className="mb-3 flex items-baseline justify-between px-1 text-[17px] font-semibold tracking-[-0.01em]">{children}{note && <span className="text-[13px] font-normal text-muted">{note}</span>}</h2>;
}

function Action({ href, label, children, download, external }: { href: string; label: string; children: ReactNode; download?: boolean; external?: boolean }) {
  return (
    <a href={href} {...(download ? { download: true } : {})} {...(external ? { target: "_blank", rel: "me noopener" } : {})} className="flex flex-col items-center gap-2 text-[12px] text-fg-2 active:scale-95">
      <span className="grid size-[52px] place-items-center rounded-full border border-white/12 bg-white/[0.06] text-fg backdrop-blur-md">{children}</span>{label}
    </a>
  );
}

export default function PhoneHome() {
  const jobs = experience.filter((e) => !e.todo);
  return (
    <div className="space-y-7 px-4 pt-[84px] pb-6">
      {/* profile card: who, what, where, and the four things people do next */}
      <section id="p-top" className="relative isolate overflow-hidden rounded-2xl border border-line-strong bg-raised bg-[radial-gradient(90%_60%_at_0%_100%,rgb(255_138_76/0.14),transparent_60%)] p-5">
        {/* behind the card: a small tilted wall of real project screens, faded into the card, with a warm light */}
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-44 overflow-hidden">
          <div className="absolute -top-20 -right-20 flex w-[115%] rotate-[-12deg] gap-3 opacity-90">
            {[["kyrier-signin", "fransunisoft", "movieverse"], ["worldbook-reader-1440", "hospital", "kyrier-signin"]].map((col, c) => (
              <div key={c} className={`flex flex-1 flex-col gap-3 ${c ? "mt-10" : ""}`}>
                {col.map((img, k) => <img key={k} src={`/img/${img}.webp`} alt="" loading="lazy" decoding="async" width={1440} height={900} className="aspect-[16/10] w-full rounded-lg object-cover object-top" />)}
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(13_13_21)_8%,rgb(13_13_21/0.8)_35%,rgb(13_13_21/0.15)_80%)]" />
        </div>
        <p data-fade style={delay(0)} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-bg/40 px-3 py-1 text-[12px] text-fg-2 backdrop-blur-md"><span className="live-dot size-1.5 rounded-full bg-live" />Open to roles and freelance</p>
        <img data-fade style={delay(0.02)} src="/img/joseph-avatar.webp" alt={`Portrait of ${person.name}`} width={144} height={144} className="mt-14 size-[84px] rounded-full object-cover ring-4 ring-raised shadow-[0_10px_30px_-10px_rgb(0_0_0/0.8)]" />
        <h1 data-fade style={delay(0.05)} className="mt-3 text-[30px] leading-[1.08] font-semibold tracking-[-0.035em]">Joseph Chidubem <span className="serif text-[1.08em] font-normal">Okafor</span></h1>
        <p data-fade style={delay(0.1)} className="mt-2 text-[15px] text-fg-2">{person.role} · Backend, cloud and data</p>
        <p data-fade style={delay(0.1)} className="mt-1 text-[13px] text-muted">Lagos, Nigeria · <span data-clock>--:--</span> WAT · {person.years} years</p>
        <div data-fade style={delay(0.15)} className="mt-6 grid grid-cols-4 gap-2">
          <Action href={`mailto:${person.email}`} label="Email"><Icon d={icon.mail} /></Action>
          <Action href={person.cv} label="CV" download><Icon d={icon.cv} /></Action>
          <Action href={person.links.github} label="GitHub" external><Mark name="GitHub" size={20} hidden /></Action>
          <Action href={person.links.linkedin} label="LinkedIn" external><span aria-hidden className="text-[17px] font-bold tracking-[-0.04em]">in</span></Action>
        </div>
      </section>

      <p className="px-1 text-[15px] leading-relaxed text-fg-2">I design products and build the <span className="serif text-[1.1em] text-fg">systems</span> behind them. Today I build the backend of Kyrier at Yuniq Technologies, on Cloudflare Workers and Node.</p>

      {/* projects: all four at once, a tap opens the case study */}
      <section>
        <Title id="p-work" note={`${projects.length} projects`}>Work</Title>
        <ul className="grid grid-cols-2 gap-3">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link to={`/work/${p.slug}`} className="block overflow-hidden rounded-2xl border border-line bg-raised transition-transform active:scale-[0.98]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  {/* the full-size picture laid out at twice the tile and scaled to half: a true thumbnail, nothing cropped wrongly */}
                  <div className="absolute top-0 left-0 h-[200%] w-[200%] origin-top-left scale-50"><ProjectVisual p={p} fill /></div>
                  <span className="absolute top-2 left-2 z-10 inline-flex items-center gap-1.5 rounded-full bg-bg/75 px-2 py-0.5 text-[11px] text-fg-2 backdrop-blur-md"><span className={`size-1.5 rounded-full ${p.status === "In progress" ? "bg-[#e8b04b]" : "bg-live"}`} />{p.status}</span>
                </div>
                <div className="p-3">
                  <p className="text-[15px] font-semibold tracking-[-0.01em]">{p.name}</p>
                  <p className="mt-1 line-clamp-2 text-[12.5px] leading-snug text-muted">{p.line}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* tools: every main one at a glance */}
      <section>
        <Title note={`${tools.length}`}>Tools</Title>
        <ul className="grid grid-cols-4 gap-px overflow-hidden rounded-2xl border border-line bg-line">
          {tools.map((t) => (
            <li key={t} className="flex flex-col items-center justify-center gap-2 bg-raised px-1 py-4 text-center">
              <span className="text-fg-2"><Mark name={t} size={24} hidden /></span>
              <span className="text-[11px] leading-tight text-muted">{t}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* what I do: one row per area; a tap opens the detail */}
      <section>
        <Title id="p-what">What I do</Title>
        <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-raised">
          {capabilities.map((c) => (
            <details key={c.title} className="group">
              <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3.5 active:bg-surface [&::-webkit-details-marker]:hidden">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent"><AreaIcon title={c.title} className="size-[18px]" /></span>
                <span className="flex-1 text-[15px] font-medium">{c.title}</span>
                <Icon d={icon.arrow} className="size-[18px] text-muted transition-transform duration-300 group-open:rotate-90" />
              </summary>
              <div className="pr-4 pb-4 pl-16">
                <p className="text-[13px] leading-relaxed text-fg-2">{c.text}</p>
                <p className="mt-2 text-[12px] leading-relaxed text-muted">{c.tools.join(" · ")}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* experience and education: rows like a statement */}
      <section>
        <Title id="p-experience">Experience</Title>
        <ol className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-raised">
          {jobs.map((e) => (
            <li key={e.company} className="flex gap-3 px-4 py-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-surface text-[11px] font-semibold tracking-[0.02em] text-fg-2">{badge(e.company)}</span>
              <div className="min-w-0">
                <p className="text-[15px] leading-snug font-medium">{e.company}</p>
                <p className="mt-0.5 text-[13px] text-fg-2">{e.role} <span className="text-muted">· {e.period}</span></p>
                <p className="mt-1.5 text-[12.5px] leading-snug text-muted">{e.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <ul className="mt-3 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-raised">
          {education.map((ed) => (
            <li key={ed.name} className="flex items-center gap-3 px-4 py-3.5">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-surface text-[11px] font-semibold text-fg-2">{badge(ed.name)}</span>
              <div className="min-w-0"><p className="text-[14px] leading-snug font-medium">{ed.name}</p><p className="text-[12.5px] text-muted">{ed.text}</p></div>
            </li>
          ))}
        </ul>
      </section>

      {/* about */}
      <section>
        <Title id="p-about">About</Title>
        <div className="rounded-2xl border border-line bg-raised p-4">
          <div className="flex items-center gap-3">
            <img src="/img/joseph-avatar.webp" alt={`Portrait of ${person.name}`} width={144} height={144} loading="lazy" className="size-14 rounded-2xl object-cover" />
            <div><p className="text-[15px] font-semibold">{person.name}</p><p className="text-[12.5px] text-muted">B.Eng. Electronic Engineering, UNN · ALX · PLP Academy</p></div>
          </div>
          <p className="mt-3 text-[13.5px] leading-relaxed text-fg-2">I like owning a feature from the first screen in Figma to the last row in the database, and making it fast, safe and simple to change. When something breaks, I trace it to the first step that fails and fix the cause. I write down what I learn: <Link to="/work/world-book" className="text-fg underline decoration-line-strong underline-offset-2">The World Book</Link>, my 631-page field guide.</p>
        </div>
      </section>

      {/* writing */}
      <section>
        <Title>Writing</Title>
        <Link to={`/writing/${articles[0].slug}`} className="flex items-center gap-3 rounded-2xl border border-line bg-raised p-4 active:scale-[0.99]">
          <span className="min-w-0 flex-1"><span className="block text-[15px] font-semibold">{articles[0].title}</span><span className="mt-1 block line-clamp-2 text-[12.5px] leading-snug text-muted">{articles[0].dek}</span></span>
          <Icon d={icon.arrow} className="size-[18px] shrink-0 text-muted" />
        </Link>
      </section>

      {/* contact: rows like settings */}
      <section>
        <Title id="p-contact">Contact</Title>
        <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-raised">
          <div className="flex items-center gap-3 px-4 py-3.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-fg text-bg"><Icon d={icon.mail} className="size-[18px]" /></span>
            <a href={`mailto:${person.email}`} className="min-w-0 flex-1"><span className="block text-[15px] font-medium">Email</span><span className="block truncate text-[12.5px] text-muted">{person.email}</span></a>
            <button type="button" data-copy={person.email} aria-live="polite" className="rounded-full bg-surface px-3.5 py-2 text-[12.5px] text-fg-2 active:scale-95">Copy</button>
          </div>
          {[["GitHub", person.links.github, "github.com/mrchidubem"], ["LinkedIn", person.links.linkedin, "linkedin.com/in/dubicventures"], ["X", person.links.x, "x.com/ChidubemOkafo17"], ["Résumé", "/resume", "One page, PDF to download"]].map(([label, href, sub]) => (
            <a key={label} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "me noopener" } : {})} className="flex items-center gap-3 px-4 py-3.5 active:bg-surface">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-surface text-fg-2">
                {label === "GitHub" ? <Mark name="GitHub" size={17} hidden /> : label === "X" ? <Mark name="X" size={15} hidden /> : label === "LinkedIn" ? <span aria-hidden className="text-[14px] font-bold tracking-[-0.04em]">in</span> : <Icon d={icon.doc} className="size-[18px]" />}
              </span>
              <span className="min-w-0 flex-1"><span className="block text-[15px] font-medium">{label}</span><span className="block truncate text-[12.5px] text-muted">{sub}</span></span>
              <Icon d={icon.arrow} className="size-[18px] text-muted" />
            </a>
          ))}
        </div>
        <p className="mt-3 px-1 text-[12.5px] text-muted">Open to full-time roles and freelance projects. Email is the best way to reach me.</p>
      </section>
    </div>
  );
}
