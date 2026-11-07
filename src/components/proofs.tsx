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
    <div id="pay" data-pay className="panel pay grid lg:grid-cols-2">
      <div className="flex min-w-0 flex-col p-5 sm:p-8 lg:border-r lg:border-line lg:p-10">
        <Title className="display title">Try to pay twice.</Title>
        <p className="mt-3 max-w-[34em] text-fg-2">Five members have paid. The pot is Blessing's. Press the button as often as you like, or a thousand times in the same instant.</p>
        <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-line py-4">
          <div><dt className="eyebrow">Times asked</dt><dd data-asked className="pay-stat mt-1.5">0</dd></div>
          <div><dt className="eyebrow">Times paid</dt><dd data-paid className="pay-stat mt-1.5">0</dd></div>
          <div><dt className="eyebrow">In the pool</dt><dd data-pool className="pay-stat mt-1.5">₦50,000</dd></div>
        </dl>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button type="button" data-pay-once className="pay-btn">Pay Blessing the pot</button>
          <button type="button" data-pay-many className="pay-more">Press it 1,000 times at once</button>
        </div>
        <p className="mt-4 flex min-h-[1.55em] flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span data-pay-said role="status" className="font-medium">Everyone has paid. The pot is ready.</span>
          <button type="button" data-pay-reset hidden className="tlink text-[14px] text-fg-2">Start again</button>
        </p>
        <p className="eyebrow mt-auto pt-6 leading-[1.5]">A small copy of the rule, running in your browser, and no money moves. The real one claims the cycle under a database lock, so a retry or a second copy of the job can't pay again.</p>
      </div>
      <div className="min-w-0 border-t border-line bg-raised p-5 sm:p-8 lg:relative lg:border-t-0 lg:p-10">
        <p className="eyebrow mb-4">The book, cycle 4</p>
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
    <figure id="links" data-book data-on="false" className="bookpage">
      <img src="/img/book-page.webp" width={1000} height={1413} loading="lazy" decoding="async" alt="Page 12 of The World Book: a table of steps for starting a new project, with cross-references in orange." className="block h-auto w-full rounded-[3px]" />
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
  ["Gmail", `"payload": { "headers": [
  {
    "name": "From",
    "value": "Ada Obi <ada@example.com>"
  },
  {
    "name": "Subject",
    "value": "Minutes from Monday"
  }
] }`],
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

const ONE_SHAPE = `{
  "from": {
    "name": "Ada Obi",
    "address": "ada@example.com"
  },
  "subject": "Minutes from Monday"
}`;

// The same three facts, marked wherever each provider puts them, so the eye can follow them into the one shape.
const FACT = /(Ada Obi|ada@example\.com|"ada" "example\.com"|Minutes from Monday)/;
const factOf = (s: string) => (s === "Ada Obi" ? "name" : s === "Minutes from Monday" ? "subject" : "address");
const Marked = ({ text }: { text: string }) => text.split(FACT).map((part, i) => (i % 2 ? <mark key={i} data-f={factOf(part)}>{part}</mark> : part));

// The inbox is an illustration with sample names, like the one shape above it.
const MAILS = [
  ["Gmail", "Ada Obi", "Minutes from Monday", "09:14"],
  ["Outlook", "Tunde Bakare", "Invoice 0047 is ready", "08:52"],
  ["Zoho", "Chioma Eze", "Launch checklist", "08:30"],
  ["Yahoo", "Femi Adeyemi", "Re: Friday standup", "08:05"],
] as const;

/** The same message as each provider hands it over, the one shape an app needs it in, and every account in one inbox. */
export function OneShape() {
  return (
    <div id="shape" data-shape className="panel shape grid lg:grid-cols-2">
      <div className="min-w-0 p-4 sm:p-8 lg:border-r lg:border-line">
        <div role="tablist" aria-label="Email providers" className="flex gap-5 overflow-x-auto border-b border-line sm:gap-7">
          {formats.map(([name], i) => (
            <button key={name} type="button" role="tab" id={`shape-tab-${i}`} aria-controls={`shape-${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1} className="shape-tab">{name}</button>
          ))}
        </div>
        {formats.map(([name, text], i) => (
          <pre key={name} role="tabpanel" tabIndex={0} id={`shape-${i}`} aria-labelledby={`shape-tab-${i}`} hidden={i !== 0} className="code mt-5 lg:min-h-[16.5em]"><Marked text={text} /></pre>
        ))}
      </div>
      <div className="min-w-0 border-t border-line bg-raised p-4 sm:p-8 lg:border-t-0">
        <p className="flex min-h-[44px] items-center border-b border-line text-[14px] font-medium">One shape</p>
        <pre tabIndex={0} className="code mt-5"><Marked text={ONE_SHAPE} /></pre>
        <div className="mt-6 border-t border-line pt-4">
          <p className="flex items-baseline justify-between gap-4 text-[14px] font-medium">One inbox <span className="font-normal text-muted">every account, one list</span></p>
          <ul data-inbox className="mt-3 grid gap-2">
            {MAILS.map(([via, from, subject, time], i) => (
              <li key={via} data-mail={i} className="mail">
                <span className="mail-via">{via}</span>
                <span className="min-w-0"><span className="block truncate font-medium">{from}</span><span className="block truncate text-fg-2">{subject}</span></span>
                <span className="text-muted tabular-nums">{time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** The live row of the record: says "up" only once a real check has come back. */
export function LiveStatus({ name }: { name: "ajo" | "book" }) {
  return (
    <span data-live={name} className="inline-flex items-center gap-2">
      <span aria-hidden data-dot className="relative size-1.5 rounded-full bg-muted" />
      <span data-said>Check it yourself</span>
    </span>
  );
}

export const OutLink = ({ href, children, className = "btn btn-line" }: { href: string; children: string; className?: string }) => (
  <a href={href} target="_blank" rel="noopener" className={className}>{children} <Arrow out /></a>
);
