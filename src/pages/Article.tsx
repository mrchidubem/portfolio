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
    <article className="pt-[84px] pb-14 md:pt-[104px] md:pb-20">
      <Container narrow>
        <Link to="/#book" className="inline-flex items-center gap-2 text-[14px]"><Arrow className="rotate-180" /> The World Book</Link>
        <Label className="mt-8">Writing · {a.date} · {a.minutes} min read</Label>
        <h1 className="display hero-title mt-3">{a.title}</h1>
        <p className="lede mt-5">{a.dek}</p>
        <div className="mt-9 space-y-10 border-t border-line pt-9">
          {a.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="display sub">{s.heading}</h2>
              <div className="mt-3 space-y-4 leading-[1.65] text-fg-2">{s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}</div>
              {s.items && (
                <ul className="mt-4 space-y-2.5 leading-[1.55] text-fg-2">
                  {s.items.map((it, i) => {
                    const cut = it.indexOf(": ");
                    return <li key={i} className="flex gap-3 border-t border-line pt-2.5"><span className="mt-0.5 text-[13px] text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span><span>{cut > 0 && cut < 50 ? <><span className="font-medium text-fg">{it.slice(0, cut)}</span>{it.slice(cut)}</> : it}</span></li>;
                  })}
                </ul>
              )}
              {s.quote && <blockquote className="display sub mt-6 border-l-2 border-fg pl-4">{s.quote}</blockquote>}
              {s.after && <div className="mt-4 space-y-4 leading-[1.65] text-fg-2">{s.after.map((p, i) => <p key={i}>{p}</p>)}</div>}
            </section>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-3 border-t border-line pt-8">
          <Link to="/work/world-book" className="btn grow sm:grow-0">The case study <Arrow /></Link>
          <a href={book.url} target="_blank" rel="noopener" className="btn btn-line grow sm:grow-0">Open the reader <Arrow out /></a>
        </div>
      </Container>
    </article>
  );
}
