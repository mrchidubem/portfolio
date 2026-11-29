import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router";
import { person } from "../data";
import { Mark } from "./icons";
import { Arrow, Container, ThemeToggle } from "./ui";

const nav = [
  ["work", "Work", "/#work"],
  ["about", "About", "/#about"],
  ["stack", "Skills", "/#capabilities"],
  ["path", "Experience", "/#path"],
  ["cv", "CV", "/resume"],
  ["contact", "Contact", "/#contact"],
] as const;

function Header() {
  return (
    <header data-header className="bar fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)]">
      <Container className="flex h-[56px] items-center justify-between gap-3 md:h-[60px]">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link to="/" className="tap flex min-w-0 items-center gap-2.5 font-semibold text-[14px] tracking-[-0.015em]">
            <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-[6px] bg-fg font-mono text-[11px] font-bold tracking-tight text-bg">
              JO
            </span>
            <span className="truncate sm:hidden">{person.first} Okafor</span>
            <span className="hidden truncate sm:inline">{person.name}</span>
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-live xl:hidden" />
          </Link>
          <span className="pill hidden xl:inline-flex">
            <span aria-hidden className="size-1.5 rounded-full bg-live" />
            <span>Lagos · <span data-clock>--:--</span> WAT</span>
          </span>
        </div>

        <nav aria-label="Sections" data-nav className="relative hidden items-center gap-6 lg:flex">
          {nav.map(([id, label, href]) => (
            <a key={id} href={href} data-nav-item={id} className="navlink">
              {label}
            </a>
          ))}
          <span aria-hidden data-nav-mark className="nav-mark" />
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link to="/resume" className="btn btn-line btn-sm px-2.5! font-mono text-[11.5px]! md:hidden">
            CV
          </Link>
          <a
            href={person.links.github}
            target="_blank"
            rel="noopener"
            aria-label="GitHub profile"
            title="GitHub"
            className="icon-btn hidden sm:inline-grid"
          >
            <Mark name="GitHub" size={16} hidden />
          </a>
          <ThemeToggle />
          <a href={person.cv} download className="btn btn-sm hidden md:inline-flex">
            Download CV <Arrow down />
          </a>
          <button
            type="button"
            data-menu-toggle
            aria-expanded="false"
            aria-controls="menu"
            aria-label="Toggle navigation menu"
            className="icon-btn menu-btn lg:hidden"
          >
            <span data-menu-word className="sr-only">Menu</span>
            <svg aria-hidden viewBox="0 0 18 18" className="menu-ico-open size-[16px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <path d="M2.5 6h13M2.5 12h13" />
            </svg>
            <svg aria-hidden viewBox="0 0 18 18" className="menu-ico-close size-[16px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <path d="M4 4l10 10M14 4L4 14" />
            </svg>
          </button>
        </div>
      </Container>

      <div id="menu" data-menu hidden className="menu lg:hidden">
        <nav aria-label="Mobile sections">
          <ul>
            {nav.map(([id, label, href], i) => (
              <li key={id} style={{ "--n": i } as CSSProperties}>
                <a href={href}>
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[11.5px] font-normal text-muted">0{i + 1}</span>
                    <span>{label}</span>
                  </span>
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-foot mt-auto grid gap-3 pt-6" style={{ "--n": nav.length } as CSSProperties}>
          <div className="surface flex items-center justify-between gap-3 px-3.5 py-2.5 font-mono text-[11.5px] text-muted">
            <span className="flex items-center gap-2 text-fg">
              <span aria-hidden className="size-1.5 rounded-full bg-live" />
              Available · Senior Systems
            </span>
            <span>Lagos · <span data-clock>--:--</span> WAT</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <a href={`mailto:${person.email}`} className="btn">Email Joseph</a>
            <a href={person.cv} download className="btn btn-line">Download CV <Arrow down /></a>
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line bg-band pt-10 pb-[max(28px,env(safe-area-inset-bottom))]">
      <Container>
        <div className="grid gap-8 pb-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 font-semibold text-[14.5px]">
              <span aria-hidden className="grid size-6 place-items-center rounded-[5px] border border-line-strong bg-card font-mono text-[10.5px] font-semibold">
                JO
              </span>
              <span>{person.name}</span>
            </div>
            <p className="mt-2.5 max-w-[40ch] text-[13.5px] text-muted leading-relaxed">
              Full-stack engineer in Lagos. I build products people trust with their money and their work.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 text-[13.5px] sm:grid-cols-3 md:col-span-7">
            <div>
              <p className="font-semibold text-fg">Work</p>
              <ul className="mt-2.5 space-y-1.5 text-fg-2">
                <li><Link to="/work/ajo" className="hover:text-fg">Ajo</Link></li>
                <li><Link to="/work/beacon" className="hover:text-fg">Beacon</Link></li>
                <li><Link to="/work/kyrier" className="hover:text-fg">Kyrier</Link></li>
                <li><Link to="/work/enuona" className="hover:text-fg">Enuona</Link></li>
                <li><Link to="/work/world-book" className="hover:text-fg">The World Book</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-fg">More</p>
              <ul className="mt-2.5 space-y-1.5 text-fg-2">
                <li><Link to="/resume" className="hover:text-fg">CV</Link></li>
                <li><a href={person.cv} download className="hover:text-fg">Download the CV</a></li>
                <li><Link to="/writing/how-i-built-the-world-book" className="hover:text-fg">How I built the World Book</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-fg">Elsewhere</p>
              <ul className="mt-2.5 space-y-1.5 text-fg-2">
                <li><a href={person.links.github} target="_blank" rel="noopener" className="hover:text-fg">GitHub</a></li>
                <li><a href={person.links.linkedin} target="_blank" rel="noopener" className="hover:text-fg">LinkedIn</a></li>
                <li><a href={person.links.x} target="_blank" rel="noopener" className="hover:text-fg">X (Twitter)</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-line pt-5 text-[12.5px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {person.name}</span>
          <span className="flex flex-wrap gap-x-5 gap-y-1">
            <span>Lagos · <span data-clock>--:--</span> WAT</span>
            <span>Updated {new Date().toLocaleDateString("en-GB", { month: "short", year: "numeric" })}</span>
          </span>
        </div>
      </Container>
    </footer>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-svh overflow-x-clip">
      <a href="#main" className="sr-only z-[90] rounded-[6px] bg-fg px-4 py-2 text-[13.5px] font-semibold text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <Header />
      <main id="main" className="relative">{children}</main>
      <Footer />
    </div>
  );
}
