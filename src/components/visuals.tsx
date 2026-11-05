// The picture for each project. Kyrier and The World Book use real screenshots; Ajo and Beacon are product screens
// designed in code while they are being built (each says so on its page).
import type { Project } from "../data";

const tint: Record<Project["slug"], string> = {
  kyrier: "bg-[linear-gradient(140deg,#0a1530_0%,#14318a_100%)]",
  "world-book": "bg-[linear-gradient(140deg,#1b1206_0%,#7a4a12_100%)]",
  fransunisoft: "bg-[linear-gradient(140deg,#0a1a33_0%,#c2410c_100%)]",
  hospital: "bg-[linear-gradient(140deg,#062a52_0%,#1d6fb8_100%)]",
  movieverse: "bg-[linear-gradient(140deg,#061226_0%,#0e5a7a_100%)]",
  ajo: "bg-[linear-gradient(140deg,#04201a_0%,#0b5e4b_100%)]",
  beacon: "bg-[linear-gradient(140deg,#160f24_0%,#4a2a86_100%)]",
};

// the name side of each stacked card: a pale wash of the project's own colour, like Apple's product tiles
export const panel: Record<Project["slug"], string> = {
  kyrier: "bg-[linear-gradient(160deg,#f5f8ff_0%,#dde6ff_100%)]",
  "world-book": "bg-[linear-gradient(160deg,#fcf8f1_0%,#f1e3cc_100%)]",
  fransunisoft: "bg-[linear-gradient(160deg,#fff7f1_0%,#fde2d0_100%)]",
  hospital: "bg-[linear-gradient(160deg,#f3f8fd_0%,#d9e9f7_100%)]",
  movieverse: "bg-[linear-gradient(160deg,#f2fafc_0%,#d6eef6_100%)]",
  ajo: "bg-[linear-gradient(160deg,#f1fbf7_0%,#d4f0e5_100%)]",
  beacon: "bg-[linear-gradient(160deg,#f8f5ff_0%,#ece5fd_100%)]",
};

// the soft coloured light at the top of each case page, in the project's own colour
export const glow: Record<Project["slug"], string> = {
  kyrier: "bg-[radial-gradient(55%_75%_at_75%_0%,rgb(46_92_255/0.34),transparent_70%)]",
  "world-book": "bg-[radial-gradient(55%_75%_at_75%_0%,rgb(214_140_40/0.30),transparent_70%)]",
  fransunisoft: "bg-[radial-gradient(55%_75%_at_75%_0%,rgb(249_115_22/0.26),transparent_70%)]",
  hospital: "bg-[radial-gradient(55%_75%_at_75%_0%,rgb(29_111_184/0.26),transparent_70%)]",
  movieverse: "bg-[radial-gradient(55%_75%_at_75%_0%,rgb(14_165_233/0.28),transparent_70%)]",
  ajo: "bg-[radial-gradient(55%_75%_at_75%_0%,rgb(16_185_129/0.26),transparent_70%)]",
  beacon: "bg-[radial-gradient(55%_75%_at_75%_0%,rgb(139_92_246/0.32),transparent_70%)]",
};

// `fill` makes the picture fill its parent (the stacked cards on the home page); otherwise it keeps its own shape
export function ProjectVisual({ p, priority = false, fill = false }: { p: Project; priority?: boolean; fill?: boolean }) {
  return (
    <div className={`overflow-hidden ${fill ? "absolute inset-0" : "relative aspect-[16/11] rounded-[20px] border border-line"} ${tint[p.slug]}`}>
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(80%_60%_at_80%_0%,rgb(255_255_255/0.14),transparent_60%)]" />
      {p.slug === "kyrier" && <Shot src="/img/kyrier-signin.webp" w={1190} h={814} alt="Kyrier's sign-in screen, with Google, Outlook, SMTP and Zoho joining into one inbox." priority={priority} />}
      {p.slug === "world-book" && <Shot src="/img/worldbook-reader-1440.webp" w={1440} h={900} alt="The World Book reader in a browser: the contents panel on the left, the book on the right, search at the top." priority={priority} />}
      {p.slug === "fransunisoft" && <Shot src="/img/fransunisoft.webp" w={1440} h={900} alt="Fransunisoft home page: Helping African Organizations Transform With AI, with Book an AI Session and Explore Ecosystem buttons." priority={priority} />}
      {p.slug === "movieverse" && <Shot src="/img/movieverse.webp" w={1440} h={900} alt="MovieVerse home page: a trending film with View Details and Watch Trailer, then new releases below." priority={priority} />}
      {p.slug === "hospital" && <Shot src="/img/hospital.webp" w={1440} h={900} alt="Hospital Management System home page: One Platform for all Your Healthcare Needs, with Book Appointment and Watch Video." priority={priority} />}
      {p.slug === "ajo" && <Shot src="/img/ajo.webp" w={1440} h={900} alt="Ajo home page: Ajo, without the wahala, with Start a circle, Try the live demo, and a phone showing a circle's ring of member names." priority={priority} />}
      {p.slug === "beacon" && <BeaconScreen />}
    </div>
  );
}

// a screenshot set into the panel like a product shot: offset, slightly cropped by the frame
function Shot({ src, w, h, alt, priority }: { src: string; w: number; h: number; alt: string; priority: boolean }) {
  return (
    <img src={src} width={w} height={h} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async"
      className="absolute top-[11%] left-[8%] w-[100%] rounded-[10px] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.75),0_0_0_1px_rgb(255_255_255/0.08)] transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:-translate-y-1.5" />
  );
}

const members = [
  { n: "Ada Obi", c: "#f97316", paid: true }, { n: "Bola Ade", c: "#0ea5e9", paid: true }, { n: "Chi Eze", c: "#a855f7", paid: true },
  { n: "Dayo Musa", c: "#14b8a6", paid: true }, { n: "Efe Okon", c: "#e11d48", paid: false },
];

function AjoScreen() {
  return (
    <div aria-label="Ajo app screen: a ₦50,000 pot with four of five members paid." role="img" className="absolute inset-0">
      <div className="absolute top-[9%] left-1/2 w-[44%] -translate-x-1/2 rounded-[26px] bg-[#0b0c0e] p-[6px] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)] transition-transform duration-700 group-hover:-translate-y-1.5">
        <div className="overflow-hidden rounded-[21px] bg-white text-[#111] [font-size:clamp(7px,0.9vw,11px)]">
          <div className="flex justify-between px-[1.4em] pt-[1em] pb-[0.6em] font-semibold"><span>9:41</span><span>100%</span></div>
          <div className="px-[1.4em] pb-[1.2em]">
            <p className="text-[0.9em] text-[#6b7280]">Office circle · March</p>
            <p className="mt-[0.2em] text-[2.4em] leading-none font-semibold tracking-tight">₦50,000</p>
            <div className="mt-[0.9em] h-[0.5em] rounded-full bg-[#e5e7eb]"><div className="h-full w-4/5 rounded-full bg-[#0f9d76]" /></div>
            <p className="mt-[0.5em] text-[0.85em] text-[#6b7280]">4 of 5 paid · payout 28 Mar</p>
          </div>
          <ul className="border-t border-[#f0f0f2]">
            {members.map((m) => (
              <li key={m.n} className="flex items-center gap-[0.7em] border-b border-[#f0f0f2] px-[1.4em] py-[0.65em]">
                <span className="grid size-[2em] place-items-center rounded-full text-[0.8em] font-semibold text-white" style={{ background: m.c }}>{m.n[0]}</span>
                <span className="font-medium">{m.n}</span>
                <span className={`ml-auto rounded-full px-[0.6em] py-[0.15em] text-[0.8em] font-semibold ${m.paid ? "bg-[#e7f6f0] text-[#0a7a5b]" : "bg-[#fdf3e2] text-[#8a5200]"}`}>{m.paid ? "Paid" : "Due"}</span>
              </li>
            ))}
          </ul>
          <div className="p-[1.2em]"><div className="rounded-[0.8em] bg-[#111] py-[0.8em] text-center font-semibold text-white">Pay ₦10,000</div></div>
        </div>
      </div>
      <div className="absolute bottom-[10%] left-[4%] w-[27%] rounded-[12px] bg-white p-[0.9em] text-[#111] shadow-[0_20px_50px_-15px_rgb(0_0_0/0.7)] [font-size:clamp(7px,0.85vw,11px)]">
        <p className="flex items-center gap-[0.5em] font-semibold"><span className="grid size-[1.4em] place-items-center rounded-full bg-[#0f9d76] text-[0.8em] text-white">✓</span>Payment confirmed</p>
        <p className="mt-[0.3em] text-[#6b7280]">Dayo Musa · ₦10,000 · ledger balanced</p>
      </div>
    </div>
  );
}

// 60 days of checks: one short outage, two slow days
const days = Array.from({ length: 60 }, (_, i) => (i === 47 ? "#ef4444" : i === 46 || i === 48 ? "#f59e0b" : "#10b981"));

function BeaconScreen() {
  return (
    <div aria-label="Beacon status page: all systems operational, 60 days of uptime with one short outage." role="img" className="absolute top-[11%] left-[8%] w-[100%] overflow-hidden rounded-[10px] bg-white text-[#111] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)] transition-transform duration-700 group-hover:-translate-y-1.5 [font-size:clamp(7px,0.95vw,12px)]">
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
  const box = { fill: "#131417", stroke: "rgb(255 255 255 / 0.12)" };
  const hot = { fill: "rgb(255 122 69 / 0.08)", stroke: "#ff7a45" };
  const sub = { fontSize: 9, fill: "#83838c" };
  return (
    <svg viewBox="0 0 520 420" className="mx-auto h-auto w-full max-w-[760px] min-w-[460px]" role="img" aria-label="Kyrier architecture: the web app reaches Auth, Setup and Mail through Cloudflare's edge; Mail and Setup ask Auth who the user is through a service binding; data lives in Postgres via Hyperdrive, sessions in Redis, slow work on Queues and message bodies in R2; Mail connects to Gmail, Outlook, Yahoo, Zoho and any IMAP/SMTP server.">
      <defs><marker id="ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#83838c" /></marker></defs>
      <g fontFamily="Geist Mono, monospace" fontSize="12" fill="#ededef" textAnchor="middle">
        <rect {...box} x="190" y="10" width="140" height="40" rx="9" /><text x="260" y="35">Web app</text>
        <path d="M260 50V82" stroke="#83838c" markerEnd="url(#ar)" />
        <rect {...box} x="20" y="86" width="480" height="36" rx="9" /><text x="260" y="109">Cloudflare edge · Workers</text>
        <path d="M100 122V150M260 122V150M420 122V150" stroke="#83838c" markerEnd="url(#ar)" />
        <rect {...hot} x="30" y="154" width="140" height="58" rx="10" /><text x="100" y="180">Auth</text><text {...sub} x="100" y="198">sign-in · sessions · 2FA</text>
        <rect {...hot} x="190" y="154" width="140" height="58" rx="10" /><text x="260" y="180">Setup</text><text {...sub} x="260" y="198">onboarding · events</text>
        <rect {...hot} x="350" y="154" width="140" height="58" rx="10" /><text x="420" y="180">Mail</text><text {...sub} x="420" y="198">connect · sync · send</text>
        <path d="M190 176H174" stroke="#ff7a45" fill="none" markerEnd="url(#ar)" />
        <path d="M350 196C300 236 160 236 120 214" stroke="#ff7a45" fill="none" markerEnd="url(#ar)" />
        <text {...sub} x="180" y="250">binding: who is this user?</text>
        <path d="M100 212V272M260 212V272M420 212V272" stroke="#83838c" markerEnd="url(#ar)" />
        <rect {...box} x="20" y="276" width="118" height="44" rx="9" /><text x="79" y="296">Postgres</text><text {...sub} x="79" y="312">via Hyperdrive</text>
        <rect {...box} x="148" y="276" width="100" height="44" rx="9" /><text x="198" y="303">Redis</text>
        <rect {...box} x="258" y="276" width="110" height="44" rx="9" /><text x="313" y="296">Queues</text><text {...sub} x="313" y="312">slow work</text>
        <rect {...box} x="378" y="276" width="122" height="44" rx="9" /><text x="439" y="296">R2</text><text {...sub} x="439" y="312">message bodies</text>
        <path d="M439 320V352" stroke="#83838c" markerEnd="url(#ar)" />
        <rect {...box} x="210" y="356" width="290" height="50" rx="9" /><text x="355" y="377">Gmail · Outlook · Yahoo · Zoho</text><text {...sub} x="355" y="395">and any IMAP / SMTP server</text>
      </g>
    </svg>
  );
}
