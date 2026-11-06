// The parts of the site you can test instead of read. The markup is here; src/client.ts makes it work.
import type { CSSProperties } from "react";
import rects from "../book-links.json";
import { Arrow } from "./ui";

const members = ["Ada Obi", "Bola Ade", "Blessing", "Dayo Musa", "Efe Okon"];
const naira = (n: number) => `₦${n.toLocaleString("en-US")}`;

/** Ajo's rule in one box: ask for the pot as often as you like, and it goes out once. */
export function PayTwice({ level = 3 }: { level?: 2 | 3 }) {
  const Title = level === 2 ? "h2" : "h3";
  return (
    <div data-pay className="pay on-dark grid lg:grid-cols-2">
      <div className="flex flex-col p-5 sm:p-8 lg:border-r lg:border-white/20 lg:p-11">
        <Title className="display text-[clamp(38px,4.6vw,82px)]">Try to pay twice.</Title>
        <p className="lede mt-5 max-w-[34em] text-[17px]!">Five members have paid. The pot is Blessing's. Press the button as often as you like, or a thousand times in the same instant.</p>
        <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-white/20 py-5">
          <div><dt className="eyebrow">Times asked</dt><dd data-asked className="mt-1.5 font-mono text-[clamp(20px,2.1vw,32px)] leading-none">0</dd></div>
          <div><dt className="eyebrow">Times paid</dt><dd data-paid className="mt-1.5 font-mono text-[clamp(20px,2.1vw,32px)] leading-none">0</dd></div>
          <div><dt className="eyebrow">In the pool</dt><dd data-pool className="mt-1.5 font-mono text-[clamp(20px,2.1vw,32px)] leading-none">₦50,000</dd></div>
        </dl>
        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" data-pay-once className="pay-btn grow sm:grow-0">Pay Blessing the pot</button>
          <button type="button" data-pay-many className="pay-more grow sm:grow-0">Press it 1,000 times at once</button>
        </div>
        <p data-pay-said role="status" className="mt-5 min-h-[1.5em] text-[16px] font-medium">Everyone has paid. The pot is ready.</p>
        <p className="mt-auto pt-8 text-[13.5px] leading-[1.5] text-white/66">A small copy of the rule, running in your browser, and no money moves. The real one claims the cycle under a database lock, so a retry or a second copy of the job can't pay again.</p>
      </div>
      <div className="relative border-t border-white/20 p-5 sm:p-8 lg:border-t-0 lg:p-11">
        <p className="eyebrow mb-5">The book, cycle 4</p>
        <table>
          <thead><tr><th scope="col">Entry</th><th scope="col">Amount</th><th scope="col">Balance</th></tr></thead>
          <tbody>
            {members.map((m, i) => <tr key={m}><td>{m} paid</td><td className="in">+{naira(10_000)}</td><td>{naira((i + 1) * 10_000)}</td></tr>)}
            <tr data-pot-row hidden><td>Pot to Blessing</td><td>−{naira(50_000)}</td><td>{naira(0)}</td></tr>
          </tbody>
        </table>
        <span data-stamp hidden className="stamp">PAID ONCE</span>
      </div>
    </div>
  );
}

/** A real page of The World Book, with its real links drawn on top when asked. */
export function BookLinks() {
  return (
    <figure data-book data-on="false" className="bookpage">
      <img src="/img/book-page.webp" width={1000} height={1413} loading="lazy" decoding="async" alt="Page 12 of The World Book: a table of steps for starting a new project, with cross-references in orange." className="block h-auto w-full" />
      <div aria-hidden>
        {(rects as number[][]).map(([x, y, w, h], i) => (
          <i key={i} style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`, "--i": i } as CSSProperties} />
        ))}
      </div>
    </figure>
  );
}
export const bookLinkCount = (rects as number[][]).length;

// Each format is from that provider's public documentation. Nothing here comes from Kyrier's code.
const formats = [
  ["Gmail", `"payload": {
  "headers": [
    { "name": "From", "value": "Ada Obi <ada@example.com>" },
    { "name": "Subject", "value": "Minutes from Monday" }
  ]
}`],
  ["Outlook", `"from": {
  "emailAddress": {
    "name": "Ada Obi",
    "address": "ada@example.com"
  }
},
"subject": "Minutes from Monday"`],
  ["Zoho", `"sender": "Ada Obi",
"fromAddress": "ada@example.com",
"subject": "Minutes from Monday"`],
  ["Yahoo and IMAP", `* 1 FETCH (ENVELOPE (
  "Mon, 3 Nov 2026 09:14:00 +0100"
  "Minutes from Monday"
  (("Ada Obi" NIL "ada" "example.com"))
  ...
))`],
] as const;

/** The same message as each provider hands it over, and the one shape an app needs it in. */
export function OneShape() {
  return (
    <div data-shape className="grid gap-px bg-white/25 lg:grid-cols-2">
      <div className="bg-kyrier-deep p-5 sm:p-8">
        <div role="tablist" aria-label="Email providers" className="flex gap-5 overflow-x-auto border-b border-white/25 sm:gap-7">
          {formats.map(([name], i) => (
            <button key={name} type="button" role="tab" id={`shape-tab-${i}`} aria-controls={`shape-${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1} className="shape-tab">{name}</button>
          ))}
        </div>
        {formats.map(([name, text], i) => (
          <pre key={name} role="tabpanel" id={`shape-${i}`} aria-labelledby={`shape-tab-${i}`} hidden={i !== 0} className="code mt-6 min-h-[11.5em]">{text}</pre>
        ))}
      </div>
      <div className="bg-kyrier-deep p-5 sm:p-8">
        <p className="flex min-h-[44px] items-center border-b border-white/25 text-[15px] font-medium">One shape</p>
        <pre className="code mt-6">{`{
  "from": {
    "name": "Ada Obi",
    "address": "ada@example.com"
  },
  "subject": "Minutes from Monday"
}`}</pre>
      </div>
    </div>
  );
}

/** The live row of the record: says "up" only once a real check has come back. */
export function LiveStatus({ name }: { name: "ajo" | "book" }) {
  return (
    <span data-live={name} className="inline-flex items-center gap-2">
      <span aria-hidden data-dot className="size-1.5 rounded-full bg-muted" />
      <span data-said>Check it yourself</span>
    </span>
  );
}

export const OutLink = ({ href, children, className = "btn btn-line" }: { href: string; children: string; className?: string }) => (
  <a href={href} target="_blank" rel="noopener" className={className}>{children} <Arrow out /></a>
);
