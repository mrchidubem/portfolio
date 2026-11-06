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
        <Link to="/#book" className="inline-flex items-center gap-2 text-[15px]"><Arrow className="rotate-180" /> The World Book</Link>
        <Label className="mt-10">Writing · {a.date} · {a.minutes} min read</Label>
        <h1 className="display mt-6 text-[clamp(46px,7vw,92px)]">{a.title}</h1>
        <p className="mt-6 text-[18px] leading-relaxed text-fg-2 md:text-[21px]">{a.dek}</p>
        <div className="mt-12 space-y-12 border-t border-line pt-12">
          {a.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="display text-[clamp(30px,3.1vw,42px)] leading-[1.08]!">{s.heading}</h2>
              <div className="mt-4 space-y-5 text-[16px] leading-[1.75] text-fg-2 md:text-[17px]">{s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}</div>
              {s.items && (
                <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-fg-2 md:text-[16px]">
                  {s.items.map((it, i) => {
                    const cut = it.indexOf(": ");
                    return <li key={i} className="flex gap-3 border-t border-line pt-3"><span className="mt-0.5 text-[13px] text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span><span>{cut > 0 && cut < 50 ? <><span className="font-medium text-fg">{it.slice(0, cut)}</span>{it.slice(cut)}</> : it}</span></li>;
                  })}
                </ul>
              )}
              {s.quote && <blockquote className="display mt-7 border-l-2 border-fg pl-5 text-[clamp(26px,2.8vw,38px)] leading-[1.14]!">{s.quote}</blockquote>}
              {s.after && <div className="mt-5 space-y-5 text-[16px] leading-[1.75] text-fg-2 md:text-[17px]">{s.after.map((p, i) => <p key={i}>{p}</p>)}</div>}
            </section>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap gap-3 border-t border-line pt-10">
          <Link to="/work/world-book" className="btn">The case study <Arrow /></Link>
          <a href={book.url} target="_blank" rel="noopener" className="btn btn-line">Open the reader <Arrow /></a>
        </div>
      </Container>
    </article>
  );
}
