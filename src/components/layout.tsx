import type { ReactNode } from "react";
import { Link } from "react-router";
import { person } from "../data";
import { Container } from "./ui";

const nav = [["Work", "/#work"], ["About", "/#about"], ["Experience", "/#experience"], ["Résumé", "/resume"]] as const;

// line icons used by the phone top bar, the quick actions and the tab bar (24 x 24, drawn with a stroke)
export const icon = {
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  cv: "M12 4v11m0 0-4-4m4 4 4-4M5 19h14",
  home: "M4 11 12 4l8 7v9h-5v-6H9v6H4z",
  work: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
  doc: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  arrow: "M9 6l6 6-6 6",
};
export function Icon({ d, className = "size-[22px]" }: { d: string; className?: string }) {
  return <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
}

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-transparent pt-[env(safe-area-inset-top)] transition-[background-color,border-color,backdrop-filter] duration-500 data-[scrolled]:border-line data-[scrolled]:bg-bg/80 data-[scrolled]:backdrop-blur-xl">
      {/* phones: an app bar (photo, name, role, two quick buttons) */}
      <div className="flex h-16 items-center gap-3 px-4 md:hidden">
        <Link to="/" className="flex min-w-0 flex-1 items-center gap-3">
          <img src="/img/joseph-avatar.webp" alt="" width={144} height={144} className="size-9 shrink-0 rounded-full object-cover ring-1 ring-line-strong" />
          <span className="min-w-0 leading-tight"><span className="block truncate text-[15px] font-semibold tracking-[-0.01em]">Joseph Okafor</span><span className="block truncate text-[12px] text-muted">{person.role}</span></span>
        </Link>
        <a href={`mailto:${person.email}`} aria-label="Email Joseph" className="grid size-10 place-items-center rounded-full text-accent transition-colors active:scale-95 active:bg-black/5"><Icon d={icon.mail} className="size-[19px]" /></a>
        <a href={person.cv} download aria-label="Download CV" className="grid size-10 place-items-center rounded-full text-accent transition-colors active:scale-95 active:bg-black/5"><Icon d={icon.cv} className="size-[19px]" /></a>
      </div>
      {/* tablets and up */}
      <Container className="hidden h-[72px] items-center md:flex">
        <Link to="/" className="group flex items-center gap-3">
          <span aria-hidden className="grid size-9 place-items-center rounded-full bg-fg text-[13px] font-semibold tracking-[-0.02em] text-bg transition-transform duration-500 group-hover:rotate-[-8deg]">JO</span>
          <span className="text-[15px] font-medium tracking-tight">{person.name}</span>
        </Link>
        <nav aria-label="Sections" className="ml-auto flex items-center gap-1 rounded-full border border-line bg-bg/60 p-1 backdrop-blur-md">
          {nav.map(([label, href]) => <a key={label} href={href} className="rounded-full px-4 py-1.5 text-[14px] text-fg-2 transition-colors hover:bg-black/[0.06] hover:text-fg">{label}</a>)}
        </nav>
        <a href="/#contact" data-magnetic className="ml-4 inline-flex rounded-full bg-[#0071e3] hover:bg-[#0077ed] px-5 py-2.5 text-[14px] font-medium text-white">Let's talk</a>
      </Container>
    </header>
  );
}

// Phones: a full-width tab bar, flat like a native app's; the active tab is amber (client.ts lights it).
const tabs = [["home", "Home", "/", icon.home], ["work", "Work", "/#work", icon.work], ["cv", "CV", "/resume", icon.doc], ["contact", "Contact", "/#contact", icon.mail]] as const;

export function TabBar() {
  return (
    <nav aria-label="Sections" data-tabbar className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-raised/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl backdrop-saturate-150 md:hidden">
      <ul className="mx-auto grid h-[60px] max-w-[480px] grid-cols-4">
        {tabs.map(([id, label, href, d]) => (
          <li key={id}>
            <a href={href} data-tab={id} className="flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium text-fg-2 transition-colors active:scale-95 aria-[current=true]:text-accent">
              <Icon d={d} />{label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line pt-8 pb-28 md:pt-10 md:pb-10">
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
