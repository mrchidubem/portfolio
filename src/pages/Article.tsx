import { Link, useParams } from "react-router";
import { articles } from "../articles";
import { projects } from "../data";
import { Arrow, Container, Label } from "../components/ui";
import NotFound from "./NotFound";

export default function Article() {
  const { slug } = useParams();
  const a = articles.find((x) => x.slug === slug);
  if (!a) return <NotFound />;
  const book = projects.find((p) => p.slug === "world-book")!;
  return (
    <article className="pt-24 pb-16 md:pt-40 md:pb-28">
      <Container narrow>
        <Link to="/" className="ulink text-[14px] text-muted hover:text-fg">← Home</Link>
        <Label className="mt-10">Writing · {a.date} · {a.minutes} min read</Label>
        <h1 className="mt-5 text-[36px] leading-[1.05] font-medium tracking-[-0.04em] md:text-[clamp(44px,5.5vw,68px)]">{a.title}</h1>
        <p className="mt-6 text-[18px] leading-relaxed text-fg-2 md:text-[21px]">{a.dek}</p>
        <div className="mt-12 space-y-12 border-t border-line pt-12">
          {a.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-[22px] font-medium tracking-[-0.02em] md:text-[26px]">{s.heading}</h2>
              <div className="mt-4 space-y-5 text-[16px] leading-[1.75] text-fg-2 md:text-[17px]">{s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}</div>
              {s.items && (
                <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-fg-2 md:text-[16px]">
                  {s.items.map((it, i) => {
                    const cut = it.indexOf(": ");
                    return <li key={i} className="flex gap-3 rounded-2xl border border-line bg-raised px-4 py-3"><span className="mt-0.5 font-mono text-[12px] text-accent">{String(i + 1).padStart(2, "0")}</span><span>{cut > 0 && cut < 50 ? <><span className="font-medium text-fg">{it.slice(0, cut)}</span>{it.slice(cut)}</> : it}</span></li>;
                  })}
                </ul>
              )}
              {s.quote && <blockquote className="mt-6 border-l-2 border-accent pl-5 font-serif text-[22px] leading-snug text-fg italic md:text-[26px]">{s.quote}</blockquote>}
              {s.after && <div className="mt-5 space-y-5 text-[16px] leading-[1.75] text-fg-2 md:text-[17px]">{s.after.map((p, i) => <p key={i}>{p}</p>)}</div>}
            </section>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap gap-3 border-t border-line pt-10">
          <Link to="/work/world-book" className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] hover:bg-[#0077ed] px-6 py-3.5 text-[15px] font-medium text-white">The case study <Arrow /></Link>
          <a href={book.url} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3.5 text-[15px] font-medium">Open the reader <Arrow /></a>
        </div>
      </Container>
    </article>
  );
}
