import type { ReactNode } from "react";
import { Link } from "react-router";
import { person } from "../data";
import { Arrow, Container } from "./ui";

const nav = [["Work", "/#work"], ["How I work", "/#method"], ["Path", "/#path"], ["CV", "/resume"], ["Contact", "/#contact"]] as const;

const icon = {
  home: "M4 11 12 4l8 7v9h-5v-6H9v6H4z",
  work: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
  doc: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
};

function Header() {
  return (
    <header data-header className="fixed inset-x-0 top-0 z-50 border-b border-transparent bg-white pt-[env(safe-area-inset-top)] transition-colors duration-200 data-[scrolled]:border-line">
      <Container className="flex h-[60px] items-center justify-between gap-6 md:h-[68px]">
        <Link to="/" className="text-[15.5px] font-medium tracking-[-0.012em]">{person.name}</Link>
        <nav aria-label="Sections" className="hidden items-center gap-8 text-[15px] md:flex">
          {nav.map(([label, href]) => <a key={label} href={href} className="tlink [background-size:0_1px] hover:[background-size:100%_1px]">{label}</a>)}
        </nav>
        <a href={person.cv} download className="inline-flex items-center gap-1.5 text-[14.5px] md:hidden">CV <Arrow down /></a>
      </Container>
    </header>
  );
}

const tabs = [["home", "Home", "/", icon.home], ["work", "Work", "/#work", icon.work], ["cv", "CV", "/resume", icon.doc], ["contact", "Contact", "/#contact", icon.mail]] as const;

function TabBar() {
  return (
    <nav aria-label="Sections" data-tabbar className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
      <ul className="mx-auto grid h-[58px] max-w-[480px] grid-cols-4">
        {tabs.map(([id, label, href, d]) => (
          <li key={id}>
            <a href={href} data-tab={id} className="flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium text-muted">
              <svg aria-hidden viewBox="0 0 24 24" className="size-[21px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"><path d={d} /></svg>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line pt-7 pb-24 md:pb-8">
      <Container className="flex flex-col gap-2 text-[13.5px] text-muted sm:flex-row sm:items-center sm:justify-between">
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
      <TabBar />
    </div>
  );
}
