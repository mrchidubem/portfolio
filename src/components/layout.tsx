import type { ReactNode } from "react";
import { Link } from "react-router";
import { person } from "../data";
import { Container } from "./ui";

const nav = [["Work", "/#work"], ["About", "/#about"], ["Experience", "/#experience"], ["Résumé", "/resume"]] as const;

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-transparent pt-[env(safe-area-inset-top)] transition-[background-color,border-color,backdrop-filter] duration-500 data-[scrolled]:border-line data-[scrolled]:bg-bg/70 data-[scrolled]:backdrop-blur-xl">
      <Container className="flex h-[72px] items-center">
        <Link to="/" className="group flex items-center gap-3" data-hover>
          <span aria-hidden className="grid size-9 place-items-center rounded-full bg-fg text-[13px] font-semibold tracking-[-0.02em] text-bg transition-transform duration-500 group-hover:rotate-[-8deg]">JO</span>
          <span className="text-[15px] font-medium tracking-tight">{person.name}</span>
        </Link>
        <nav aria-label="Sections" className="ml-auto hidden items-center gap-1 rounded-full border border-line bg-white/[0.03] p-1 backdrop-blur-md md:flex">
          {nav.map(([label, href]) => <a key={label} href={href} data-hover className="rounded-full px-4 py-1.5 text-[14px] text-fg-2 transition-colors hover:bg-white/[0.07] hover:text-fg">{label}</a>)}
        </nav>
        <a href="/#contact" data-magnetic className="ml-auto hidden rounded-full bg-fg px-5 py-2.5 text-[14px] font-medium text-bg md:ml-4 md:inline-flex">Let's talk</a>
      </Container>
    </header>
  );
}

// On phones the sections sit in a floating tab bar at the bottom, within thumb's reach, like a native app.
const tabs = [
  ["Work", "/#work", "M4 6h16M4 12h16M4 18h10"],
  ["About", "/#about", "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0"],
  ["Résumé", "/resume", "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"],
  ["Contact", "/#contact", "M4 6h16v12H4zM4 7l8 6 8-6"],
] as const;

export function TabBar() {
  return (
    <nav aria-label="Sections" className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-[max(14px,env(safe-area-inset-bottom))] md:hidden">
      {/* the page-transition name sits on the bar itself: on the nav it would stop the blur from seeing the page */}
      <ul data-tabbar className="flex w-full max-w-[400px] items-center justify-between rounded-full border border-line-strong bg-raised/75 p-1.5 shadow-[0_16px_50px_-12px_rgb(0_0_0/0.7)] backdrop-blur-xl backdrop-saturate-150">
        {tabs.map(([label, href, d]) => (
          <li key={label} className="flex-1">
            <a href={href} data-tab={href.split("#")[1] ?? "resume"} className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-full text-[11px] font-medium text-muted transition-[color,background-color,transform] duration-200 active:scale-95 aria-[current=true]:bg-fg aria-[current=true]:text-bg">
              <svg aria-hidden viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line pt-10 pb-32 md:pb-10">
      <Container className="flex flex-col gap-3 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} {person.name}</span>
        <span className="flex flex-wrap gap-x-6 gap-y-1">
          <span>Lagos · <span data-clock>--:--</span> WAT</span>
          <span>Updated {new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</span>
          <span>React, TypeScript, WebGL · served from Cloudflare's edge</span>
        </span>
      </Container>
    </footer>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-svh overflow-x-clip">
      <a href="#main" className="sr-only z-[90] rounded-full bg-fg px-4 py-2 text-[14px] text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
      <Header />
      <main id="main" className="relative">{children}</main>
      <Footer />
      <TabBar />
      <div aria-hidden className="grain" />
      <div aria-hidden className="cursor" data-cursor><span /></div>
    </div>
  );
}
