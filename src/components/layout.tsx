import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router";
import { person } from "../data";
import { Arrow, Container } from "./ui";

const nav = [["work", "Work", "/#work"], ["about", "About", "/#about"], ["path", "Path", "/#path"], ["cv", "CV", "/resume"], ["contact", "Contact", "/#contact"]] as const;

function Header() {
  return (
    <header data-header className="bar fixed inset-x-0 top-0 z-50 border-b border-transparent pt-[env(safe-area-inset-top)] transition-colors duration-200 data-[scrolled]:border-line">
      <Container className="flex h-[60px] items-center justify-between gap-6 md:h-[64px]">
        <Link to="/" className="text-[14px] font-medium tracking-[-0.005em]">{person.name}</Link>
        <nav aria-label="Sections" data-nav className="relative hidden items-center gap-7 text-[14px] md:flex">
          {nav.map(([id, label, href]) => <a key={id} href={href} data-nav-item={id} className="navlink">{label}</a>)}
          <span aria-hidden data-nav-mark className="nav-mark" />
        </nav>
        <button type="button" data-menu-toggle aria-expanded="false" aria-controls="menu" className="-mr-1 inline-flex min-h-11 items-center px-1 text-[14px] font-medium md:hidden">
          <span data-menu-word>Menu</span>
        </button>
      </Container>
      <div id="menu" data-menu hidden className="menu md:hidden">
        <nav aria-label="Sections">
          <ul>
            {nav.map(([id, label, href], i) => (
              <li key={id} style={{ "--n": i } as CSSProperties}>
                <a href={href} className="display title">{label} <Arrow /></a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-foot mt-auto grid gap-3 pt-8" style={{ "--n": nav.length } as CSSProperties}>
          <a href={`mailto:${person.email}`} className="text-[14px] text-fg-2">{person.email}</a>
          <a href={person.cv} download className="btn btn-line w-full">Download CV <Arrow down /></a>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line pt-6 pb-[max(24px,env(safe-area-inset-bottom))]">
      <Container className="flex flex-col gap-1.5 text-[14px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} {person.name}</span>
        <span className="flex flex-wrap gap-x-6 gap-y-1">
          <span>Lagos, <span data-clock>--:--</span> WAT</span>
          <span>Updated {new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</span>
        </span>
      </Container>
    </footer>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-svh overflow-x-clip">
      <a href="#main" className="sr-only z-[90] bg-fg px-4 py-2 text-[14px] text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to the page</a>
      <Header />
      <main id="main" className="relative">{children}</main>
      <Footer />
    </div>
  );
}
