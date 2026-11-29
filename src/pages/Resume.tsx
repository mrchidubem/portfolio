import type { ReactNode } from "react";
import { education, experience, person, projects, toolbox } from "../data";
import { Arrow, Container } from "../components/ui";

// Executive CV: structured sheet on screen, razor-sharp A4 document in print (/Joseph-Chidubem-Okafor-CV.pdf).
export default function Resume() {
  const jobs = experience.filter((e) => !e.todo);
  return (
    <section className="resume bg-band pt-[84px] pb-16 md:pt-[104px] md:pb-22 print:bg-white print:pt-0 print:pb-0">
      <Container narrow>
        <div className="surface p-6 sm:p-10 print:p-0">
          <div className="flex flex-wrap items-start justify-between gap-6 pb-1 print:pb-0">
            <div>
              <h1 className="display hero-title">{person.name}</h1>
              <p className="mt-1.5 font-medium text-[16px] text-fg-2 print:mt-1 print:text-[13.5px]">
                {person.role} · {person.city}
              </p>
              <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[12.5px] text-muted print:mt-1.5 print:text-[11px]">
                <a href={`mailto:${person.email}`} className="hover:text-fg">{person.email}</a>
                <a href={person.site} className="hover:text-fg">{person.site.replace("https://", "")}</a>
                <a href={person.links.github} className="hover:text-fg">github.com/mrchidubem</a>
                <a href={person.links.linkedin} className="hover:text-fg">linkedin.com/in/dubicventures</a>
              </p>
            </div>
            <a href={person.cv} download data-noprint className="btn">
              Download PDF <Arrow down />
            </a>
          </div>

          <Block title="Executive Summary">
            <p className="text-[14.5px] leading-relaxed text-fg-2 print:text-[12px]">
              Full-stack and distributed systems engineer with {person.years}+ years shipping high-trust web applications and backend services. Experienced designing idempotent event pipelines, double-entry financial ledgers, multi-region Durable Object monitors, and dual-runtime TypeScript services executing identically on Cloudflare Workers and Node.js.
            </p>
          </Block>

          <Block title="Experience">
            {jobs.map((e) => (
              <div key={e.company} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6 print:grid-cols-[135px_1fr] print:gap-4">
                <p className="font-mono text-[12.5px] text-muted tabular-nums print:text-[11px]">{e.period}</p>
                <div>
                  <p className="font-semibold text-[15px] text-fg print:text-[12.5px]">
                    {e.role} · <span className="font-medium text-fg-2">{e.company}</span>
                  </p>
                  <p className="mt-1 text-[14px] leading-relaxed text-fg-2 print:text-[12px]">{e.text}</p>
                  {e.points && (
                    <ul className="points mt-1.5 space-y-1 text-[13.5px] leading-[1.5] text-fg-2 print:space-y-0.5 print:text-[11.5px]">
                      {e.points.map((x) => <li key={x}>{x}</li>)}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </Block>

          <Block title="Selected Systems & Architecture">
            <div className="space-y-4 print:space-y-2">
              {projects.filter((p) => p.slug !== "hospital").map((p) => (
                <div key={p.slug} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6 print:grid-cols-[135px_1fr] print:gap-4">
                  <p className="font-mono text-[12.5px] text-muted tabular-nums print:text-[11px]">{p.year} · {p.status}</p>
                  <div>
                    <p className="font-semibold text-[14.5px] text-fg print:inline print:text-[12px]">
                      {p.name}
                      {p.url && <span className="font-mono font-normal text-[12px] text-muted print:text-[10.5px]"> · {p.url.replace("https://", "")}</span>}
                    </p>
                    <span className="hidden print:inline"> — </span>
                    <p className="mt-0.5 text-[14px] leading-relaxed text-fg-2 print:mt-0 print:inline print:text-[11.5px]">{p.line}</p>
                    <p className="mt-1 font-mono text-[11.5px] text-muted print:hidden">{p.stack.join(" · ")}</p>
                  </div>
                </div>
              ))}
            </div>
          </Block>

          <Block title="Education & Fellowships">
            <div className="space-y-1.5">
              {education.map((ed) => (
                <p key={ed.name} className="text-[14px] print:text-[12px]">
                  <span className="font-semibold text-fg">{ed.name}</span>
                  <span className="text-fg-2"> · {ed.text}</span>
                </p>
              ))}
            </div>
          </Block>

          <Block title="Technical Capabilities">
            <dl className="grid gap-y-1.5 text-[13.5px] print:gap-y-1 print:text-[11.5px]">
              {toolbox.map(([group, items]) => (
                <div key={group} className="flex flex-col gap-0.5 sm:flex-row sm:gap-4 print:flex-row print:gap-3">
                  <dt className="font-medium text-fg sm:w-44 sm:shrink-0 print:w-[135px]">{group}</dt>
                  <dd className="text-fg-2">{items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Block>
        </div>
      </Container>
    </section>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-7 border-t border-line pt-6 break-inside-avoid print:mt-2.5 print:pt-2">
      <h2 className="caps-tag mb-4 text-muted print:mb-1.5">{title}</h2>
      <div className="space-y-4 print:space-y-1.5">{children}</div>
    </div>
  );
}
