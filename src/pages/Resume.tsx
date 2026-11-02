import type { ReactNode } from "react";
import { education, experience, person, projects, toolbox } from "../data";
import { Container, Label } from "../components/ui";

// The CV: one page that reads well on screen and prints cleanly on paper (index.css, @media print).
// The build prints it to /Joseph-Chidubem-Okafor-CV.pdf (scripts/cv-pdf.mjs), so the PDF can never drift from it.
export default function Resume() {
  const jobs = experience.filter((e) => !e.todo);
  return (
    <section className="resume pt-36 pb-24 md:pt-44 print:pt-0 print:pb-0">
      <Container narrow>
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <h1 className="text-[clamp(36px,5vw,52px)] leading-[1.05] font-medium tracking-[-0.04em]">{person.name}</h1>
            <p className="mt-2 text-[18px] text-fg-2 print:mt-1 print:text-[15px]">{person.role} · {person.city}</p>
          </div>
          <a href={person.cv} download data-noprint className="rounded-full bg-[#0071e3] hover:bg-[#0077ed] px-5 py-2.5 text-[14px] font-medium text-white transition-opacity hover:opacity-85">Download PDF</a>
        </div>
        <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-[14px] text-fg-2 print:mt-2 print:text-[12px]">
          <a href={`mailto:${person.email}`}>{person.email}</a>
          <a href={person.site}>{person.site.replace("https://", "")}</a>
          <a href={person.links.github}>github.com/mrchidubem</a>
          <a href={person.links.linkedin}>linkedin.com/in/dubicventures</a>
        </p>

        <Block title="Profile">
          <p className="leading-relaxed text-fg-2">Full-stack engineer with {person.years} years of building for the web. I design in Figma, build interfaces in React, and work mostly on the backend: APIs, data, queues and services that run on Cloudflare Workers and Node from one codebase.</p>
        </Block>

        <Block title="Experience">
          {jobs.map((e) => (
            <div key={e.company} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6 print:grid-cols-[150px_1fr] print:gap-4">
              <p className="font-mono text-[13px] text-muted">{e.period}</p>
              <div><p className="font-medium">{e.role} · {e.company}</p><p className="mt-1 leading-relaxed text-fg-2">{e.text}</p></div>
            </div>
          ))}
        </Block>

        <Block title="Selected projects">
          <div className="space-y-4 print:space-y-2">
            {/* the hospital project joins the CV once its case study (my exact part) is written */}
            {projects.filter((p) => p.slug !== "hospital").map((p) => (
              <div key={p.slug} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6 print:grid-cols-[150px_1fr] print:gap-4">
                <p className="font-mono text-[13px] text-muted">{p.year} · {p.status}</p>
                <div><p className="font-medium print:inline">{p.name}{p.url && <span className="font-normal text-muted"> · {p.url.replace("https://", "")}</span>}</p><span className="hidden print:inline"> — </span><p className="mt-1 leading-relaxed text-fg-2 print:mt-0 print:inline">{p.line}</p><p className="mt-1 font-mono text-[12px] text-muted print:hidden">{p.stack.join(" · ")}</p></div>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Education">
          {education.map((ed) => (
            <p key={ed.name}><span className="font-medium">{ed.name}</span><span className="text-fg-2"> · {ed.text}</span></p>
          ))}
        </Block>

        <Block title="Skills">
          <dl className="grid gap-y-1.5 text-[14px] print:gap-y-0.5 print:text-[11px]">
            {toolbox.map(([group, items]) => (
              <div key={group} className="flex flex-col gap-0.5 sm:flex-row sm:gap-3 print:flex-row print:gap-3"><dt className="text-muted sm:w-48 sm:shrink-0 print:w-[150px]">{group}</dt><dd className="text-fg-2">{items.join(", ")}</dd></div>
            ))}
          </dl>
        </Block>
      </Container>
    </section>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-12 border-t border-line pt-8 break-inside-avoid print:mt-2 print:pt-2">
      <Label className="mb-5 print:mb-2">{title}</Label>
      <div className="space-y-5 print:space-y-1.5">{children}</div>
    </div>
  );
}
