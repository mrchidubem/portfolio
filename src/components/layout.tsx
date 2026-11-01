import type { ReactNode } from "react";
import { Link } from "react-router";
import { person } from "../data";
import { Container } from "./ui";

const nav = [["Work", "/#work"], ["About", "/#about"], ["Experience", "/#experience"], ["Résumé", "/resume"], ["Contact", "/#contact"]] as const;

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-transparent pt-[env(safe-area-inset-top)] transition-[background-color,border-color,backdrop-filter] duration-300 data-[scrolled]:border-line data-[scrolled]:bg-bg/80 data-[scrolled]:backdrop-blur-xl">
      <Container className="flex h-16 items-center">
        <Link to="/" className="text-[15px] font-medium tracking-tight">{person.name}</Link>
        <nav aria-label="Sections" className="ml-auto hidden items-center gap-8 sm:flex">
          {nav.map(([label, href]) => <a key={label} href={href} className="ulink text-[14px] text-fg-2 hover:text-fg">{label}</a>)}
        </nav>
        <button type="button" data-theme-toggle aria-label="Switch between dark and light" className="ml-6 grid size-9 place-items-center rounded-full border border-line-strong text-fg-2 transition-colors hover:text-fg max-sm:ml-auto">
          <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" /></svg>
        </button>
        <details className="group relative ml-3 sm:hidden" data-menu>
          <summary className="cursor-pointer list-none rounded-full border border-line-strong px-4 py-1.5 text-[14px] text-fg-2 [&::-webkit-details-marker]:hidden">Menu</summary>
          <nav aria-label="Sections" className="absolute top-12 right-0 w-56 rounded-2xl border border-line-strong bg-raised p-2 shadow-2xl">
            {nav.map(([label, href]) => <a key={label} href={href} className="block rounded-xl px-4 py-3 text-[15px] text-fg-2 hover:bg-surface hover:text-fg">{label}</a>)}
          </nav>
        </details>
      </Container>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col gap-3 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} {person.name}</span>
        <span className="flex flex-wrap gap-x-6 gap-y-1"><a href="/resume" className="ulink hover:text-fg-2">Résumé</a><span>Updated {new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</span><span>Built with React, TypeScript and Tailwind CSS · served from Cloudflare's edge</span></span>
      </Container>
    </footer>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-svh overflow-x-clip">
      <a href="#main" className="sr-only z-[60] rounded-full bg-fg px-4 py-2 text-[14px] text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
      <div aria-hidden className="halo pointer-events-none absolute inset-x-0 top-0 h-[700px]" />
      <div aria-hidden className="spot pointer-events-none fixed inset-0" />
      <Header />
      <main id="main" className="relative">{children}</main>
      <Footer />
    </div>
  );
}
