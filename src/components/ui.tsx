import type { ReactNode } from "react";

export function Container({ children, className = "", narrow = false }: { children: ReactNode; className?: string; narrow?: boolean }) {
  return <div className={`wrap ${narrow ? "max-w-[820px]!" : ""} ${className}`}>{children}</div>;
}

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

export function Status({ value }: { value: string }) {
  const tone = value === "In progress" ? "bg-beacon" : "bg-live";
  return (
    <span className="pill">
      <span aria-hidden className={`size-1.5 rounded-full ${tone}`} />
      {value}
    </span>
  );
}

// `out` points up and to the right: this link leaves the site
export function Arrow({ className = "", out = false, down = false }: { className?: string; out?: boolean; down?: boolean }) {
  const d = out ? "M4.5 11.5l7-7M5.5 4.5h6v6" : down ? "M8 2.5v11M3.5 9L8 13.5 12.5 9" : "M2.5 8h11M9 3.5L13.5 8 9 12.5";
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={`size-[14px] shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

export function CheckIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 8.5l3.2 3.2L13 4.8" />
    </svg>
  );
}

export function ThemeToggle() {
  return (
    <button
      type="button"
      data-theme-toggle
      aria-label="Appearance"
      title="Toggle light / dark appearance"
      className="icon-btn shrink-0"
    >
      {/* Moon shown in Light mode */}
      <svg aria-hidden viewBox="0 0 20 20" className="size-[16px] [:root[data-theme=dark]_&]:hidden" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16.2 12.4A6.7 6.7 0 0 1 7.6 3.8a6.7 6.7 0 1 0 8.6 8.6Z" />
      </svg>
      {/* Sun shown in Dark mode */}
      <svg aria-hidden viewBox="0 0 20 20" className="hidden size-[16px] [:root[data-theme=dark]_&]:block" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="10" cy="10" r="3.4" />
        <path d="M10 2.3v1.9M10 15.8v1.9M2.3 10h1.9M15.8 10h1.9M4.6 4.6l1.3 1.3M14.1 14.1l1.3 1.3M15.4 4.6l-1.3 1.3M5.9 14.1l-1.3 1.3" />
      </svg>
    </button>
  );
}
