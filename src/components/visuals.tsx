// The picture for each project: real screenshots, and Beacon's screen drawn in code while it's being built (its page says so).
import type { Project } from "../data";

/** A real app window, the way a Mac shows one: a slim bar, three lights and the window's name. */
export function MacWindow({ src, w, h, alt, title, status, className = "", reveal = false, eager = false }: { src: string; w: number; h: number; alt: string; title: string; status?: string; className?: string; reveal?: boolean; eager?: boolean }) {
  return (
    <figure data-reveal={reveal || undefined} className={`mac ${className}`}>
      <div aria-hidden className="mac-bar"><i /><i /><i /><span>{title}</span></div>
      <img src={src} width={w} height={h} loading={eager ? undefined : "lazy"} decoding="async" className="block h-auto w-full" alt={alt} />
      <div aria-hidden className="mac-foot">{status && <span>{status}</span>}</div>
    </figure>
  );
}

export function ProjectVisual({ p }: { p: Project }) {
  if (p.slug === "beacon") return <div className="relative aspect-[16/10] overflow-hidden rounded-[8px] bg-raised shadow-[0_0_0_1px_rgb(11_11_11/0.07)]"><BeaconScreen /></div>;
  if (p.slug === "kyrier")
    return <MacWindow eager src="/img/kyrier-inbox.webp" w={1418} h={855} title="Kyrier Mail" status="Inbox · 6 unread" alt="Kyrier Mail: the accounts down the side, the inbox in the middle and an open email on the right." />;
  if (p.slug === "world-book")
    return <MacWindow eager src="/img/worldbook-window.webp" w={1440} h={866} title="The World Book" status="Page 1 of 631" alt="The World Book reader in a browser: the contents panel on the left, the book on the right." />;
  const [src, w, h, alt] = shots[p.slug];
  return <img src={src} width={w} height={h} alt={alt} decoding="async" fetchPriority="high" className="shot" style={{ maxWidth: w }} />;
}

const shots: Record<Exclude<Project["slug"], "beacon">, [string, number, number, string]> = {
  kyrier: ["/img/kyrier-dash.webp", 1600, 985, "Kyrier's dashboard: emails sent today, deliverability, active accounts, send speed, a performance chart and recent campaigns."],
  "world-book": ["/img/worldbook-reader-1440.webp", 1440, 900, "The World Book reader in a browser: the contents panel on the left, the book on the right."],
  fransunisoft: ["/img/fransunisoft.webp", 1440, 900, "Fransunisoft home page: Helping African Organizations Transform With AI."],
  movieverse: ["/img/movieverse.webp", 1440, 900, "MovieVerse home page: a trending film with View Details and Watch Trailer, then new releases."],
  hospital: ["/img/hospital.webp", 1440, 900, "Hospital Management System home page: One Platform for all Your Healthcare Needs."],
  ajo: ["/img/ajo.webp", 1600, 1000, "Ajo home page: Ajo, without the wahala, with Start a circle, Try the live demo, and a phone showing a circle."],
};

// 60 days of checks: one short outage, two slow days
const days = Array.from({ length: 60 }, (_, i) => (i === 47 ? "#ef4444" : i === 46 || i === 48 ? "#f59e0b" : "#10b981"));

function BeaconScreen() {
  return (
    <div aria-label="Beacon status page: all systems operational, 60 days of uptime with one short outage." role="img" className="absolute top-[11%] left-[8%] w-[100%] overflow-hidden rounded-[10px] bg-white text-[#111] shadow-[0_24px_60px_-24px_rgb(0_0_0/0.35)] transition-transform duration-700 group-hover:-translate-y-1.5 [font-size:clamp(7px,0.95vw,12px)]">
      <div className="flex items-center gap-[0.5em] border-b border-[#eee] bg-[#fafafa] px-[1em] py-[0.7em]">
        <span className="size-[0.7em] rounded-full bg-[#ff5f57]" /><span className="size-[0.7em] rounded-full bg-[#febc2e]" /><span className="size-[0.7em] rounded-full bg-[#28c840]" />
        <span className="ml-[1em] rounded-[0.4em] bg-[#efefef] px-[0.8em] py-[0.2em] text-[0.85em] text-[#666]">status.shop.example</span>
      </div>
      <div className="p-[1.6em] pr-[14%]">
        <div className="flex items-center justify-between"><p className="text-[1.3em] font-semibold">Shop status</p><span className="rounded-[0.4em] border border-[#e5e5e5] px-[0.8em] py-[0.3em] text-[0.85em]">Subscribe</span></div>
        <div className="mt-[1em] rounded-[0.6em] bg-[#047857] px-[1em] py-[0.8em] font-semibold text-white">All systems operational</div>
        {[["Shop API", "99.95%"], ["Checkout", "100%"]].map(([name, up], row) => (
          <div key={name} className="mt-[1.2em]">
            <div className="mb-[0.4em] flex justify-between text-[0.9em]"><span className="font-medium">{name}</span><span className="text-[#6b7280]">{up} uptime</span></div>
            <div className="flex h-[2.2em] gap-[0.18em]">{days.map((c, i) => <span key={i} className="flex-1 rounded-[0.15em]" style={{ background: row ? "#10b981" : c }} />)}</div>
          </div>
        ))}
        <p className="mt-[1.4em] text-[0.9em] font-semibold">Past incidents</p>
        <p className="mt-[0.3em] text-[0.85em] text-[#6b7280]">Shop API returned 503 for 6 minutes · Resolved</p>
      </div>
    </div>
  );
}

export function KyrierArchitecture() {
  const box = { fill: "#ffffff", stroke: "rgb(0 0 0 / 0.32)" };
  const hot = { fill: "rgb(200 241 53 / 0.25)", stroke: "#0b0b0b" };
  const sub = { fontSize: 9, fill: "#646464" };
  return (
    <svg viewBox="0 0 520 420" className="mx-auto h-auto w-full max-w-[760px] min-w-[460px]" role="img" aria-label="Kyrier architecture: the web app reaches Auth, Setup and Mail through Cloudflare's edge; Mail and Setup ask Auth who the user is through a service binding; data lives in Postgres via Hyperdrive, sessions in Redis, slow work on Queues and message bodies in R2; Mail connects to Gmail, Outlook, Yahoo, Zoho and any IMAP/SMTP server.">
      <defs><marker id="ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#646464" /></marker></defs>
      <g fontFamily="Plex Mono, monospace" fontSize="12" fill="#0b0b0b" textAnchor="middle">
        <rect {...box} x="190" y="10" width="140" height="40" rx="9" /><text x="260" y="35">Web app</text>
        <path d="M260 50V82" stroke="#646464" markerEnd="url(#ar)" />
        <rect {...box} x="20" y="86" width="480" height="36" rx="9" /><text x="260" y="109">Cloudflare edge · Workers</text>
        <path d="M100 122V150M260 122V150M420 122V150" stroke="#646464" markerEnd="url(#ar)" />
        <rect {...hot} x="30" y="154" width="140" height="58" rx="10" /><text x="100" y="180">Auth</text><text {...sub} x="100" y="198">sign-in · sessions · 2FA</text>
        <rect {...hot} x="190" y="154" width="140" height="58" rx="10" /><text x="260" y="180">Setup</text><text {...sub} x="260" y="198">onboarding · events</text>
        <rect {...hot} x="350" y="154" width="140" height="58" rx="10" /><text x="420" y="180">Mail</text><text {...sub} x="420" y="198">connect · sync · send</text>
        <path d="M190 176H174" stroke="#0b0b0b" fill="none" markerEnd="url(#ar)" />
        <path d="M350 196C300 236 160 236 120 214" stroke="#0b0b0b" fill="none" markerEnd="url(#ar)" />
        <text {...sub} x="180" y="250">binding: who is this user?</text>
        <path d="M100 212V272M260 212V272M420 212V272" stroke="#646464" markerEnd="url(#ar)" />
        <rect {...box} x="20" y="276" width="118" height="44" rx="9" /><text x="79" y="296">Postgres</text><text {...sub} x="79" y="312">via Hyperdrive</text>
        <rect {...box} x="148" y="276" width="100" height="44" rx="9" /><text x="198" y="303">Redis</text>
        <rect {...box} x="258" y="276" width="110" height="44" rx="9" /><text x="313" y="296">Queues</text><text {...sub} x="313" y="312">slow work</text>
        <rect {...box} x="378" y="276" width="122" height="44" rx="9" /><text x="439" y="296">R2</text><text {...sub} x="439" y="312">message bodies</text>
        <path d="M439 320V352" stroke="#646464" markerEnd="url(#ar)" />
        <rect {...box} x="210" y="356" width="290" height="50" rx="9" /><text x="355" y="377">Gmail · Outlook · Yahoo · Zoho</text><text {...sub} x="355" y="395">and any IMAP / SMTP server</text>
      </g>
    </svg>
  );
}
