import type { CSSProperties, ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1120px] px-[max(24px,env(safe-area-inset-left))] ${className}`}>{children}</div>;
}

// a block that rises in as it scrolls into view (client.ts); `delay` staggers neighbours
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" | "article" | "section" }) {
  return <Tag data-reveal className={className} style={delay ? ({ "--d": `${delay}s` } as CSSProperties) : undefined}>{children}</Tag>;
}

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`font-mono text-[12px] tracking-[0.08em] text-muted uppercase ${className}`}>{children}</p>;
}

export function Status({ value }: { value: string }) {
  const tone = value === "In progress" ? "bg-[#e8b04b]" : "bg-live";
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[12px] text-fg-2">
      <span className={`size-1.5 rounded-full ${tone}`} />{value}
    </span>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return <svg aria-hidden viewBox="0 0 16 16" className={`size-3.5 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 12 12 4M6 4h6v6" /></svg>;
}
