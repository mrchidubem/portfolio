// Precision application frames and dual-theme systems architecture topologies.
import type { Project } from "../data";

const HD: Record<string, string> = {
  "/img/ajo-statement-window.webp": "/img/ajo-statement-window.webp 1600w, /img/ajo-statement-window@2x.webp 2880w",
  "/img/ajo.webp": "/img/ajo.webp 1600w, /img/ajo@2x.webp 2880w",
  "/img/enuona-command.webp": "/img/enuona-command.webp 1600w, /img/enuona-command@2x.webp 2880w",
  "/img/enuona-live.webp": "/img/enuona-live.webp 1600w, /img/enuona-live@2x.webp 2880w",
  "/img/worldbook-reader-1440.webp": "/img/worldbook-reader-1440.webp 1440w, /img/worldbook-reader.webp 2880w",
};
export const srcSetFor = (src: string) => HD[src];
export const FULL = "(min-width: 1060px) 940px, calc(100vw - 64px)";
export const BESIDE = "(min-width: 1220px) 920px, 81vw";

export function MacWindow({
  src, w, h, alt, title, status, className = "", reveal = false, eager = false, sizes = FULL,
}: {
  src: string; w: number; h: number; alt: string; title: string; status?: string; className?: string; reveal?: boolean; eager?: boolean; sizes?: string;
}) {
  return (
    <figure data-reveal={reveal || undefined} className={`mac ${className}`}>
      <div aria-hidden className="mac-bar">
        <i /><i /><i />
        <span>{title}</span>
      </div>
      <img
        src={src}
        srcSet={srcSetFor(src)}
        sizes={srcSetFor(src) && sizes}
        width={w}
        height={h}
        loading={eager ? undefined : "lazy"}
        decoding="async"
        className="block h-auto w-full"
        alt={alt}
      />
      {status && (
        <div aria-hidden className="mac-foot">
          <span>{title}</span>
          <span>{status}</span>
        </div>
      )}
    </figure>
  );
}

export function ProjectVisual({ p }: { p: Project }) {
  if (p.slug === "beacon") return <MacWindow eager {...BEACON_BOARD} />;
  if (p.slug === "enuona")
    return <MacWindow eager src="/img/enuona-live.webp" w={1600} h={1000} title="enuona.josephokafor.workers.dev · Admin" status="Live estate · Palmgrove" alt="Enuona Admin, Live estate: four numbers that switch what the site plan shows, the estate drawn as a site plan with one open alarm, and the houses with visitors listed beside it." />;
  if (p.slug === "kyrier")
    return <MacWindow eager src="/img/kyrier-inbox.webp" w={1418} h={855} title="Kyrier Mail · Unified Workspace" status="5 Providers · Normalized" alt="Kyrier Mail: the accounts down the side, the inbox in the middle and an open email on the right." />;
  if (p.slug === "world-book")
    return <MacWindow eager src="/img/worldbook-reader-1440.webp" w={1440} h={900} title="worldbook.josephokafor.workers.dev" status="Page 1 of 631 · 1,846 links" alt="The World Book reader in a browser: the contents panel on the left, the book on the right." />;
  const [src, w, h, alt, status] = shots[p.slug];
  return <MacWindow eager src={src} w={w} h={h} title={p.url ? p.url.replace("https://", "") : p.name} status={status} alt={alt} />;
}

const shots: Record<Exclude<Project["slug"], "beacon" | "enuona">, [string, number, number, string, string?]> = {
  kyrier: ["/img/kyrier-dash.webp", 1600, 985, "Kyrier's dashboard: emails sent today, deliverability, active accounts, send speed, a performance chart and recent campaigns.", "Workers + Node"],
  "world-book": ["/img/worldbook-reader-1440.webp", 1440, 900, "The World Book reader in a browser: the contents panel on the left, the book on the right.", "631 pages"],
  fransunisoft: ["/img/fransunisoft.webp", 1440, 900, "Fransunisoft home page: Helping African Organizations Transform With AI.", "Next.js · Production"],
  movieverse: ["/img/movieverse.webp", 1440, 900, "MovieVerse home page: featured cinema stage, Just Dropped feed across 25 countries and 15 languages, and release notifications.", "Cloudflare Workers · D1"],
  hospital: ["/img/hospital.webp", 1440, 900, "Hospital Management System home page: One Platform for all Your Healthcare Needs.", "Team Delivery"],
  ajo: ["/img/ajo.webp", 1600, 1000, "Ajo flagship landing page: Group savings you can verify, with live desktop ledger workspace and five-language support.", "Cloudflare Workers · Hyperdrive"],
};

const BEACON_BOARD = {
  src: "/img/beacon-board.webp",
  w: 1600,
  h: 1000,
  title: "beacon-core.josephbeacon.workers.dev",
  status: "6 Regions · SHA-256 Sealed",
  alt: "Beacon's board for Kola Foods: seven monitors across six global regions, 24-hour latency traces, and live status telemetry.",
};

/** Dual-theme Principal Systems Topology Diagram for Kyrier. */
export function KyrierArchitecture() {
  const box = { fill: "var(--color-card)", stroke: "var(--color-line-strong)", strokeWidth: 1.2 };
  const hot = { fill: "var(--color-kyrier-tint)", stroke: "var(--color-kyrier-deep)", strokeWidth: 1.4 };
  const sub = { fontSize: 9.5, fill: "var(--color-muted)" };
  const edgeLine = { stroke: "var(--color-muted)", strokeWidth: 1.2 };
  return (
    <svg
      viewBox="0 0 560 430"
      className="mx-auto h-auto w-full max-w-[780px] min-w-[480px]"
      role="img"
      aria-label="Kyrier distributed architecture: Web client enters Cloudflare Edge / Node gateway, routing to Auth, Setup, and Mail services; Setup and Mail verify sessions via internal RPC service bindings to Auth; persistence spans PostgreSQL via Hyperdrive, Upstash Redis, Queues, and R2 object storage, syncing across Gmail, Outlook, Yahoo, Zoho, and IMAP/SMTP."
    >
      <defs>
        <marker id="ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M0 0L8 4L0 8z" fill="var(--color-muted)" />
        </marker>
        <marker id="ar-hot" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M0 0L8 4L0 8z" fill="var(--color-fg)" />
        </marker>
      </defs>
      <g fontFamily="Plex Mono, ui-monospace, monospace" fontSize="11.5" fill="var(--color-fg)" textAnchor="middle">
        {/* Client */}
        <rect {...box} x="195" y="12" width="170" height="40" rx="7" />
        <text x="280" y="36" fontWeight="600">Kyrier Web Client</text>
        <path d="M280 52V84" {...edgeLine} fill="none" markerEnd="url(#ar)" />

        {/* Gateway */}
        <rect fill="var(--color-raised)" stroke="var(--color-line-strong)" strokeWidth="1.2" x="24" y="88" width="512" height="38" rx="7" />
        <text x="280" y="111" fontWeight="600">Dual-Runtime Ingress · Cloudflare Workers Edge / Node.js Docker</text>

        <path d="M110 126V156M280 126V156M450 126V156" {...edgeLine} fill="none" markerEnd="url(#ar)" />

        {/* 3 Core Services */}
        <rect {...hot} x="30" y="160" width="160" height="60" rx="8" />
        <text x="110" y="185" fontWeight="600">Auth Service</text>
        <text {...sub} x="110" y="204">sessions · OAuth · 2FA</text>

        <rect {...hot} x="200" y="160" width="160" height="60" rx="8" />
        <text x="280" y="185" fontWeight="600">Setup Service</text>
        <text {...sub} x="280" y="204">onboarding · OpenAPI</text>

        <rect {...hot} x="370" y="160" width="160" height="60" rx="8" />
        <text x="450" y="185" fontWeight="600">Mail Service</text>
        <text {...sub} x="450" y="204">connect · sync · send</text>

        {/* Internal Service Bindings */}
        <path d="M200 184H193" stroke="var(--color-fg)" strokeWidth="1.3" fill="none" markerEnd="url(#ar-hot)" />
        <path d="M370 206C315 244 175 244 130 222" stroke="var(--color-fg)" strokeWidth="1.2" strokeDasharray="3 3" fill="none" markerEnd="url(#ar-hot)" />
        <text {...sub} x="255" y="253">Internal Service Binding (zero public hop)</text>

        {/* Storage & Async */}
        <path d="M92 220V280M220 220V280M345 220V280M468 220V280" {...edgeLine} fill="none" markerEnd="url(#ar)" />
        <rect {...box} x="24" y="284" width="132" height="48" rx="7" />
        <text x="90" y="305" fontWeight="600">PostgreSQL</text>
        <text {...sub} x="90" y="321">via Hyperdrive</text>

        <rect {...box} x="168" y="284" width="104" height="48" rx="7" />
        <text x="220" y="305" fontWeight="600">Redis</text>
        <text {...sub} x="220" y="321">rate &amp; session</text>

        <rect {...box} x="284" y="284" width="118" height="48" rx="7" />
        <text x="343" y="305" fontWeight="600">Queues</text>
        <text {...sub} x="343" y="321">idempotent jobs</text>

        <rect {...box} x="414" y="284" width="122" height="48" rx="7" />
        <text x="475" y="305" fontWeight="600">Cloudflare R2</text>
        <text {...sub} x="475" y="321">MIME payloads</text>

        {/* External Providers */}
        <path d="M475 332V362" {...edgeLine} fill="none" markerEnd="url(#ar)" />
        <rect {...box} x="224" y="366" width="312" height="50" rx="7" />
        <text x="380" y="388" fontWeight="600">Gmail · Microsoft Graph · Yahoo · Zoho</text>
        <text {...sub} x="380" y="405">+ Generic RFC 3501 IMAP / SMTP Servers</text>
      </g>
    </svg>
  );
}

type Box = [string, string, boolean?];
export const architecture: Record<string, { title: string; layers: [string, Box[]][]; note: string }> = {
  ajo: {
    title: "How it's built",
    layers: [
      ["01 Client", [["Installable PWA", "React + TypeScript, zero-CLS hero, 5 Nigerian languages"]]],
      ["02 Edge API", [["Hono on Cloudflare Workers", "Zod boundary schemas, sessions, CSRF, deterministic error envelope", true]]],
      ["03 Async", [["Idempotent Payout Consumer", "Cloudflare Queues + DB cycle lock; guarantees single disbursement", true], ["Scheduled Sweeper", "Per-minute cron for due reminders and grace-window transitions"], ["Webhook Deduplicator", "Paystack HMAC check + event-id ledger before mutation"]]],
      ["04 Persistence", [["PostgreSQL via Hyperdrive", "Append-only double-entry ledger + SHA-256 receipt chain", true], ["Paystack Gateway", "Server-authoritative kobo amounts"], ["Resend", "OTP codes & cryptographic receipts"]]],
    ],
    note: "The same code runs on Cloudflare Workers (with Hyperdrive, Queues and Durable Objects) and on Node (with Redis and BullMQ).",
  },
  beacon: {
    title: "How it's built",
    layers: [
      ["01 Surfaces", [["Incident Command & Replay", "React workspace: multi-region timeline, on-call schedules, root-cause hints"], ["Public Tamper-Evident Status", "Browser-side SHA-256 verification of every published event"]]],
      ["02 Edge Core", [["beacon-core Worker", "Hono + Zod API, SSRF-hardened HTTP/TCP validator & Sentry/Grafana inbound webhooks", true], ["Crypto Offload", "Argon2id password hashing isolated inside Durable Objects"]]],
      ["03 Probes", [["Regional Durable Object Checkers", "10-second tick across 6 global regions (Paris, Atlanta, Los Angeles, Singapore); HTTP, API, TCP/TLS & DNS", true]]],
      ["04 Persistence", [["PostgreSQL via Hyperdrive", "Least-privilege role; atomic incident + outbox alert transactions", true], ["Salted v2 Seal Chain", "Public metadata + private hash commitment per event"]]],
      ["05 Escalation", [["Slack · Discord · Telegram", "Single-tap acknowledgement links"], ["Resend & HMAC Webhooks", "Signed delivery with automatic escalation ladder"]]],
    ],
    note: "Beacon runs on its own Cloudflare account, so it keeps watching even when the systems it watches are down.",
  },
  enuona: {
    title: "How it will be built",
    layers: [
      ["01 Surfaces", [["Command", "Desktop control room"], ["Admin", "Estate office web"], ["Gate", "Offline-capable Android tablet"], ["Patrol", "NFC checkpoint phone"], ["Resident", "iOS & Android"], ["Zero-Data", "WhatsApp, USSD & SMS"]]],
      ["02 Gateway", [["Unified Edge Gateway", "Authentication, per-estate tenant isolation, rate limits & offline delta sync", true]]],
      ["03 Domains", [["Identity", "SSO, MFA, RBAC"], ["Access", "Visitor passes & gates"], ["Safety", "Priority-coded alarms & SOP locks", true], ["Billing", "Dues & utility vending"], ["Notify", "Multi-channel paging"], ["Audit", "Hash-chained log"]]],
      ["04 Storage", [["PostgreSQL + RLS", "Strict row-level security per estate", true], ["Object Store", "Encrypted media"], ["Transactional Outbox", "Per-service event delivery"]]],
    ],
    note: "All 7 screens and 45 design rules are live in the prototype; the services behind them come next.",
  },
  movieverse: {
    title: "How it's built",
    layers: [
      ["01 Calm Cinema UI", [["React 19 + Semantic Tokens", "Gallery Stone light & Velvet Screening Room dark, ⌘K global search, notification popover & 5-tab mobile dock"]]],
      ["02 Security Gate", [["Hono + Zod Ingress", "HttpOnly sessions, PBKDF2-SHA256, constant-time CSRF, CSP & rate limiter", true]]],
      ["03 Domain & Proxy", [["TMDB Drops & Watch Gateway", "Server-held key, live daily drops across 25 countries & 15 languages, direct provider links & 2-tier SWR cache", true], ["Alerts & Taste Engine", "Deduplicated release notifications, per-film Notify Me alerts & cosine-similarity recommendations"]]],
      ["04 Dual Storage", [["Cloudflare D1 / node:sqlite", "One DatabasePort running identically on Workers edge and Node 22 containers", true]]],
    ],
    note: "Served from one origin on Cloudflare Workers (with no-cache HTML headers) so session cookies work natively, deploys take effect immediately, and zero API keys reach the browser.",
  },
};

export function Layers({ slug }: { slug: string }) {
  const a = architecture[slug];
  return (
    <div className="layers">
      {a.layers.map(([name, boxes], i) => (
        <div key={name}>
          {i > 0 && (
            <div aria-hidden className="layer-arrow mb-2">
              <span />
              <svg width="14" height="14" viewBox="0 0 14 14"><path d="M7 1v11M2.5 7.5L7 12l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
            </div>
          )}
          <div className="layer-row">
            <span>{name}</span>
            <div className="layer-boxes">
              {boxes.map(([t, s, hot]) => (
                <div key={t} className={`layer-box${hot ? " hot" : ""}`}>
                  <b>{t}</b>
                  <small>{s}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
