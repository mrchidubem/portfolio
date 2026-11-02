import { Fragment, type CSSProperties, type ReactNode } from "react";

// a delay for a CSS entrance (data-fade) or a reveal
export const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

// Text whose letters rise out of a mask one after another. CSS only (index.css), so it never waits for a script.
// `start` continues the count from text before it; `block` puts each word on its own line.
// The parent heading carries the readable text in aria-label.
export function Rise({ text, start = 0, block = false, className = "" }: { text: string; start?: number; block?: boolean; className?: string }) {
  let i = start;
  return text.split(" ").map((word, w) => (
    <Fragment key={w}>
      {w > 0 && " "}
      <span aria-hidden className={`${block ? "mask" : "mask-i"} ${className}`}>
        {[...word].map((c, k) => <span key={k} className="char" style={{ "--i": i++ } as CSSProperties}>{c}</span>)}
      </span>
    </Fragment>
  ));
}

export function Container({ children, className = "", narrow = false }: { children: ReactNode; className?: string; narrow?: boolean }) {
  return <div className={`mx-auto w-full ${narrow ? "max-w-[860px]" : "max-w-[1280px]"} px-[max(20px,env(safe-area-inset-left))] md:px-10 ${className}`}>{children}</div>;
}

// a block that rises in as it scrolls into view (client.ts); `delay` staggers neighbours
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" | "article" | "section" }) {
  return <Tag data-reveal className={className} style={delay ? ({ "--d": `${delay}s` } as CSSProperties) : undefined}>{children}</Tag>;
}

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`flex items-center gap-2.5 font-mono text-[12px] tracking-[0.08em] text-muted uppercase ${className}`}><span aria-hidden className="h-px w-5 bg-accent" />{children}</p>;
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
