// Interactive Invariant Labs: executable proofs running directly in the visitor's browser.
import type { CSSProperties } from "react";
import rects from "../book-links.json";
import { Arrow, CheckIcon } from "./ui";

const members = ["Ada Obi", "Bola Ade", "Blessing", "Dayo Musa", "Efe Okon"];
const naira = (n: number) => `₦${n.toLocaleString("en-US")}`;

/** Lab 01 — Ajo's idempotent payout lock: 1,000 concurrent claims, exactly 1 payout. */
export function PayTwice({ level = 3 }: { level?: 2 | 3 }) {
  const Title = level === 2 ? "h2" : "h3";
  return (
    <div id="pay" data-pay className="panel pay">
      <div className="lab-head">
        <span className="font-semibold text-fg">Pay the pot twice</span>
        <span className="hidden sm:inline">A lock on the cycle, so a payout runs once</span>
      </div>
      <div className="grid lg:grid-cols-2">
        <div className="flex min-w-0 flex-col p-5 sm:p-7 lg:border-r lg:border-line lg:p-8">
          <Title className="display title">Try to pay twice.</Title>
          <p className="mt-2.5 max-w-[38em] text-[15px] text-fg-2 leading-relaxed">
            Five members have contributed. The ₦50,000 pot belongs to Blessing. Trigger the payout once — or fire 1,000 concurrent claims in the same instant.
          </p>
          <dl className="mt-5 grid grid-cols-3 divide-x divide-line rounded-[6px] border border-line bg-raised">
            <div className="p-3 sm:p-3.5"><dt className="caps-tag text-muted">Claims</dt><dd data-asked className="pay-stat mt-1.5">0</dd></div>
            <div className="p-3 sm:p-3.5"><dt className="caps-tag text-muted">Disbursed</dt><dd data-paid className="pay-stat mt-1.5">0</dd></div>
            <div className="p-3 sm:p-3.5"><dt className="caps-tag text-muted">Pool</dt><dd data-pool className="pay-stat mt-1.5">₦50,000</dd></div>
          </dl>
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            <button type="button" data-pay-once className="pay-btn">Disburse ₦50,000 pot</button>
            <button type="button" data-pay-many className="pay-more">Fire 1,000 concurrent claims</button>
          </div>
          <p className="mt-4 flex min-h-[1.5em] flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[14px]">
            <span data-pay-said role="status" className="font-medium text-fg">Pool funded (5/5). Ready to disburse.</span>
            <button type="button" data-pay-reset hidden className="tlink font-mono text-[12.5px] text-muted hover:text-fg">Reset state</button>
          </p>
          <p className="eyebrow mt-auto pt-5">
            In-browser model of Ajo's payout worker: in production, the queue consumer acquires a database lock on the cycle before calling Paystack, guaranteeing exactly-once disbursement across retries.
          </p>
        </div>

        <div className="min-w-0 border-t border-line bg-band p-5 sm:p-7 lg:border-t-0 lg:p-8">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="caps-tag text-muted">The record · Cycle 4</p>
            <span className="font-mono text-[11.5px] text-muted">SHA-256 SEALED</span>
          </div>
          <table>
            <thead>
              <tr><th scope="col">Movement</th><th scope="col">Delta</th><th scope="col">Pool</th></tr>
            </thead>
            <tbody>
              {members.map((m, i) => (
                <tr key={m}>
                  <td>{m} paid</td>
                  <td className="in">+{naira(10_000)}</td>
                  <td>{naira((i + 1) * 10_000)}</td>
                </tr>
              ))}
              <tr data-pot-row hidden>
                <td>Pot disbursed → Blessing</td>
                <td>−{naira(50_000)}</td>
                <td>{naira(0)}</td>
              </tr>
            </tbody>
          </table>
          <span data-stamp hidden className="stamp">
            <CheckIcon /> PAID EXACTLY ONCE · LOCK HELD
          </span>
        </div>
      </div>
    </div>
  );
}

/** Lab 02 — Beacon's live status page verified in-browser with WebCrypto SHA-256. */
export const BEACON_STATUS = "https://beacon-core.josephbeacon.workers.dev/s/kola-foods";
export function SealCheck({ level = 3 }: { level?: 2 | 3 }) {
  const Title = level === 2 ? "h2" : "h3";
  return (
    <div id="seal" data-seal className="panel seal">
      <div className="lab-head">
        <span className="font-semibold text-fg">Check the status history</span>
        <a href={BEACON_STATUS} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-fg hover:underline">
          Kola Foods <Arrow out />
        </a>
      </div>
      <div className="grid lg:grid-cols-2">
        <div className="flex min-w-0 flex-col p-5 sm:p-7 lg:border-r lg:border-line lg:p-8">
          <Title className="display title">Try to rewrite history.</Title>
          <p className="mt-2.5 max-w-[38em] text-[15px] text-fg-2 leading-relaxed">
            Live incident history fetched from Beacon. Each entry commits to the SHA-256 digest of its predecessor. Verify the chain in your browser — then mutate a single word and re-verify.
          </p>
          <dl className="mt-5 grid grid-cols-3 divide-x divide-line rounded-[6px] border border-line bg-raised">
            <div className="p-3 sm:p-3.5"><dt className="caps-tag text-muted">Entries</dt><dd data-seal-total className="pay-stat mt-1.5">–</dd></div>
            <div className="p-3 sm:p-3.5"><dt className="caps-tag text-muted">Verified</dt><dd data-seal-checked className="pay-stat mt-1.5">0</dd></div>
            <div className="p-3 sm:p-3.5"><dt className="caps-tag text-muted">Tampered</dt><dd data-seal-changed className="pay-stat seal-stat mt-1.5">–</dd></div>
          </dl>
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            <button type="button" data-seal-verify disabled className="seal-btn">Verify SHA-256 chain</button>
            <button type="button" data-seal-tamper disabled className="pay-more">Mutate one word</button>
          </div>
          <p className="mt-4 flex min-h-[1.5em] flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[14px]">
            <span data-seal-said role="status" className="font-medium text-fg">Fetches live sealed chain when scrolled into view.</span>
            <button type="button" data-seal-reset hidden className="tlink font-mono text-[12.5px] text-muted hover:text-fg">Restore original</button>
          </p>
          <p className="eyebrow mt-auto pt-5">
            Computed locally via <code className="text-fg">crypto.subtle.digest("SHA-256")</code> over canonicalized JSON. Any silent edit breaks the cryptographic link immediately.
          </p>
        </div>

        <div className="min-w-0 border-t border-line bg-band p-5 sm:p-7 lg:border-t-0 lg:p-8">
          <div className="flex items-center justify-between gap-4">
            <p className="caps-tag text-muted">Live status · last 30 days</p>
            <span className="font-mono text-[11.5px] text-muted">v2 COMMITMENT</span>
          </div>
          <p data-seal-banner className="seal-banner mt-3">Connecting to Beacon edge…</p>
          <div data-seal-parts className="mt-4 grid gap-3.5" />
          <p className="caps-tag mt-6 mb-1.5 text-muted">Append-Only Hash Chain</p>
          <ol data-seal-list className="seal-list" />
        </div>
      </div>
    </div>
  );
}

/** Real page 12 of The World Book with its invisible link regions highlighted on demand. */
export function BookLinks() {
  return (
    <figure id="links" data-book data-on="false" className="bookpage">
      <img src="/img/book-page.webp" width={1000} height={1413} loading="lazy" decoding="async" alt="Page 12 of The World Book: a table of steps for starting a new project, with cross-references highlighted." className="block h-auto w-full rounded-[5px]" />
      <div aria-hidden>
        {(rects as number[][]).map(([x, y, w, h], i) => (
          <i key={i} style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`, "--i": i } as CSSProperties} />
        ))}
      </div>
    </figure>
  );
}
export const bookLinkCount = (rects as number[][]).length;

const formats = [
  ["Gmail REST", `"payload": { "headers": [
  { "name": "From",
    "value": "Ada Obi <ada@example.com>" },
  { "name": "Subject",
    "value": "Minutes from Monday" }
] }`],
  ["MS Graph", `"from": { "emailAddress": {
  "name": "Ada Obi",
  "address": "ada@example.com"
} },
"subject": "Minutes from Monday"`],
  ["Zoho Mail", `"sender": "Ada Obi",
"fromAddress": "ada@example.com",
"subject": "Minutes from Monday"`],
  ["IMAP (RFC 3501)", `* 1 FETCH (ENVELOPE (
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

const FACT = /(Ada Obi|ada@example\.com|"ada" "example\.com"|Minutes from Monday)/;
const factOf = (s: string) => (s === "Ada Obi" ? "name" : s === "Minutes from Monday" ? "subject" : "address");
const Marked = ({ text }: { text: string }) => text.split(FACT).map((part, i) => (i % 2 ? <mark key={i} data-f={factOf(part)}>{part}</mark> : part));

const MAILS = [
  ["Gmail", "Ada Obi", "Minutes from Monday", "09:14"],
  ["Outlook", "Tunde Bakare", "Invoice 0047 is ready", "08:52"],
  ["Zoho", "Chioma Eze", "Launch checklist", "08:30"],
  ["Yahoo", "Femi Adeyemi", "Re: Friday standup", "08:05"],
] as const;

const Step = ({ n, title, note }: { n: string; title: string; note: string }) => (
  <p className="step">
    <span className="step-n">{n}</span>
    <span className="font-semibold text-fg">{title}</span>
    <span className="step-note">{note}</span>
  </p>
);

export function OneShape() {
  return (
    <div id="shape" data-shape className="panel shape">
      <div className="lab-head">
        <span className="font-semibold text-fg">One shape for every provider</span>
        <span className="hidden sm:inline">From each provider's public format to one shape</span>
      </div>
      <div className="shape-io">
        <div className="min-w-0 p-5 sm:p-7">
          <Step n="01" title="Heterogeneous provider payloads" note="Hover any highlighted token to trace it across schemas" />
          <div role="tablist" aria-label="Email providers" className="mt-4 flex gap-5 overflow-x-auto border-b border-line">
            {formats.map(([name], i) => (
              <button key={name} type="button" role="tab" id={`shape-tab-${i}`} aria-controls={`shape-${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1} className="shape-tab">
                {name}
              </button>
            ))}
          </div>
          {formats.map(([name, text], i) => (
            <pre key={name} role="tabpanel" tabIndex={0} id={`shape-${i}`} aria-labelledby={`shape-tab-${i}`} hidden={i !== 0} className="code shape-code mt-3.5">
              <Marked text={text} />
            </pre>
          ))}
        </div>
        <span aria-hidden className="shape-arrow">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2.5 8h11M9 3.5L13.5 8 9 12.5" /></svg>
        </span>
        <div className="min-w-0 border-t border-line bg-band p-5 sm:p-7 lg:border-t-0 lg:border-l">
          <Step n="02" title="Canonical domain envelope" note="Single strict contract consumed by UI &amp; queues" />
          <div aria-hidden className="mt-4 hidden min-h-[40px] border-b border-line lg:block" />
          <pre tabIndex={0} className="code shape-code mt-3.5"><Marked text={ONE_SHAPE} /></pre>
        </div>
      </div>
      <div className="border-t border-line bg-card p-5 sm:p-7">
        <Step n="03" title="Unified multi-provider stream" note="Every connected mailbox rendered identically" />
        <ul data-inbox className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MAILS.map(([via, from, subject, time], i) => (
            <li key={via} data-mail={i} className="mail">
              <span className="mail-via">{via}</span>
              <span className="min-w-0">
                <span className="block truncate font-semibold text-fg">{from}</span>
                <span className="block truncate text-fg-2">{subject}</span>
              </span>
              <span className="text-muted tabular-nums">{time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Live edge probe badge updated asynchronously from /status. */
export function LiveStatus({ name, label }: { name: "ajo" | "book" | "beacon" | "enuona"; label?: string }) {
  return (
    <span data-live={name} className="pill">
      <span aria-hidden data-dot className="relative size-1.5 rounded-full bg-muted" />
      {label ? (
        <>
          <span>{label}</span>
          <span data-said className="sr-only" />
        </>
      ) : (
        <span data-said>Edge probe</span>
      )}
    </span>
  );
}

export const OutLink = ({ href, children, className = "btn btn-line" }: { href: string; children: string; className?: string }) => (
  <a href={href} target="_blank" rel="noopener" className={className}>
    {children} <Arrow out />
  </a>
);
