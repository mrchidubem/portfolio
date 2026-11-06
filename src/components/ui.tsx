import type { ReactNode } from "react";

export function Container({ children, className = "", narrow = false }: { children: ReactNode; className?: string; narrow?: boolean }) {
  return <div className={`wrap ${narrow ? "max-w-[920px]!" : ""} ${className}`}>{children}</div>;
}

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

export function Status({ value }: { value: string }) {
  const tone = value === "In progress" ? "bg-[#b7791f]" : "bg-live";
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[12.5px]">
      <span aria-hidden className={`size-1.5 rounded-full ${tone}`} />{value}
    </span>
  );
}

// `out` points up and to the right: this link leaves the site
export function Arrow({ className = "", out = false, down = false }: { className?: string; out?: boolean; down?: boolean }) {
  const d = out ? "M4.5 11.5l7-7M5.5 4.5h6v6" : down ? "M8 2.5v11M3.5 9L8 13.5 12.5 9" : "M2.5 8h11M9 3.5L13.5 8 9 12.5";
  return <svg aria-hidden viewBox="0 0 16 16" className={`size-[15px] shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.4"><path d={d} /></svg>;
}
