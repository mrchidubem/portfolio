import { Link, useParams } from "react-router";
import { articles } from "../articles";
import { projects } from "../data";
import { Arrow, Container } from "../components/ui";
import NotFound from "./NotFound";

export default function Article() {
  const { slug } = useParams();
  const a = articles.find((x) => x.slug === slug);
  if (!a) return <NotFound />;
  const book = projects.find((p) => p.slug === "world-book")!;
  return (
    <article className="pt-[84px] pb-16 md:pt-[104px] md:pb-22">
      <Container narrow>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link to="/#book" className="btn btn-line btn-sm">
            <Arrow className="rotate-180" /> The World Book
          </Link>
          <span className="pill">{a.date} · {a.minutes} min read</span>
        </div>
        <h1 className="display hero-title mt-6">{a.title}</h1>
        <p className="lede mt-4">{a.dek}</p>

        <div className="mt-9 space-y-10 border-t border-line pt-9">
          {a.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="display sub">{s.heading}</h2>
              <div className="mt-3 space-y-4 text-[16px] leading-[1.68] text-fg-2">
                {s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
              </div>
              {s.items && (
                <ul className="surface mt-4 divide-y divide-line">
                  {s.items.map((it, i) => {
                    const cut = it.indexOf(": ");
                    return (
                      <li key={i} className="flex gap-3.5 p-4 text-[15px] leading-[1.58] text-fg-2">
                        <span className="mt-0.5 font-mono text-[12px] text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                        <span>
                          {cut > 0 && cut < 50 ? (
                            <>
                              <span className="font-semibold text-fg">{it.slice(0, cut)}</span>
                              {it.slice(cut)}
                            </>
                          ) : (
                            it
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
              {s.quote && (
                <blockquote className="surface mt-5 border-l-3! border-l-fg! bg-band px-5 py-4 font-medium text-[16.5px] text-fg leading-snug">
                  {s.quote}
                </blockquote>
              )}
              {s.after && (
                <div className="mt-4 space-y-4 text-[16px] leading-[1.68] text-fg-2">
                  {s.after.map((p, i) => <p key={i}>{p}</p>)}
                </div>
              )}
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3 border-t border-line pt-8">
          <Link to="/work/world-book" className="btn grow sm:grow-0">Read the case study <Arrow /></Link>
          <a href={book.url} target="_blank" rel="noopener" className="btn btn-line grow sm:grow-0">Open web reader <Arrow out /></a>
        </div>
      </Container>
    </article>
  );
}
