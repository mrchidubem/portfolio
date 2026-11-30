import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router";
import { person } from "../data";
import { Mark } from "./icons";
import { Arrow, Container, ThemeToggle } from "./ui";

const nav = [
  ["work", "Work", "/#work"],
  ["about", "About", "/#about"],
  ["path", "Experience", "/#path"],
  ["stack", "Skills", "/#capabilities"],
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
    <footer className="site-footer">
      <Container>
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-id">
              <span aria-hidden className="footer-monogram">
                JO
              </span>
              <div>
                <strong className="footer-name">{person.name}</strong>
                <span className="footer-role">Full-Stack &amp; Distributed Systems Engineer</span>
              </div>
            </div>
            <p className="footer-desc">
              Building software people trust with their money and their work — from PostgreSQL ledgers and idempotent
              queues to accessible React interfaces.
            </p>
            <div className="footer-status">
              <span aria-hidden className="footer-status-dot" />
              <span>All production systems operational · Lagos, NG</span>
            </div>
          </div>

          <div className="footer-col">
            <p className="footer-heading">01 · Shipped Systems</p>
            <ul className="footer-list">
              <li>
                <Link to="/work/ajo">
                  <span>Ajo</span>
                  <span className="footer-tag footer-tag-live">Live</span>
                </Link>
              </li>
              <li>
                <Link to="/work/kyrier">
                  <span>Kyrier</span>
                  <span className="footer-tag footer-tag-work">At work</span>
                </Link>
              </li>
              <li>
                <Link to="/work/beacon">
                  <span>Beacon</span>
                  <span className="footer-tag footer-tag-live">Live</span>
                </Link>
              </li>
              <li>
                <Link to="/work/enuona">
                  <span>Enuona</span>
                  <span className="footer-tag">Prototype</span>
                </Link>
              </li>
              <li>
                <Link to="/work/world-book">
                  <span>The World Book</span>
                  <span className="footer-tag footer-tag-live">Live</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-heading">02 · Architecture &amp; Dossier</p>
            <ul className="footer-list">
              <li>
                <Link to="/resume">
                  <span>Interactive CV</span>
                  <Arrow />
                </Link>
              </li>
              <li>
                <a href={person.cv} download>
                  <span>Download CV (PDF)</span>
                  <Arrow down />
                </a>
              </li>
              <li>
                <a href="/#method">
                  <span>How I keep it true</span>
                </a>
              </li>
              <li>
                <a href="/#capabilities">
                  <span>Capabilities &amp; stack</span>
                </a>
              </li>
              <li>
                <Link to="/writing/how-i-built-the-world-book">
                  <span>Building The World Book</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-heading">03 · Direct Channels</p>
            <ul className="footer-list">
              <li>
                <a href={`mailto:${person.email}`}>
                  <span>{person.email}</span>
                </a>
              </li>
              <li>
                <a href={person.links.github} target="_blank" rel="noopener">
                  <span>GitHub · @mrchidubem</span>
                  <Arrow out />
                </a>
              </li>
              <li>
                <a href={person.links.linkedin} target="_blank" rel="noopener">
                  <span>LinkedIn · /in/dubicventures</span>
                  <Arrow out />
                </a>
              </li>
              <li>
                <a href={person.links.x} target="_blank" rel="noopener">
                  <span>X · @ChidubemOkafo17</span>
                  <Arrow out />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-colophon">
          <span>
            © {new Date().getFullYear()} {person.name} · Engineered in Lagos, Nigeria
          </span>
          <span className="footer-stack-note">React 19 · TypeScript · Tailwind v4 · Cloudflare Workers Edge</span>
          <div className="footer-telemetry">
            <span>
              Lagos · <span data-clock>--:--</span> WAT (UTC+1)
            </span>
            <a href="#main" className="footer-top-btn">
              Top ↑
            </a>
          </div>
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
