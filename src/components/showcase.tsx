/** Real screens of the live products, in quiet frames. Shared by the home page and the case pages. */

/** One screenshot, sharp on every screen: 1x and 2x. */
export function Img({ src, alt, w, h, eager = false }: { src: string; alt: string; w: number; h: number; eager?: boolean }) {
  return (
    <img
      src={`${src}.webp`}
      // only the fresh captures have a sharper copy; the older pictures are already large enough
      srcSet={src.startsWith("/img/shots/") ? `${src}.webp 1x, ${src}-2x.webp 2x` : undefined}
      width={w}
      height={h}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className="block h-auto w-full"
    />
  );
}

export type ShotSet = { light: string; dark?: string; w: number; h: number };
export type Screens = { desk: ShotSet; phone?: ShotSet; alt: string; label?: string };

/** A light screenshot and, when the product has one, its dark twin; the page's theme picks which shows. */
function Themed({ set, alt, eager }: { set: ShotSet; alt: string; eager?: boolean }) {
  return (
    <>
      <div className={set.dark ? "only-light" : ""}>
        <Img src={set.light} alt={alt} w={set.w} h={set.h} eager={eager} />
      </div>
      {set.dark && (
        <div className="only-dark">
          <Img src={set.dark} alt={alt} w={set.w} h={set.h} eager={eager} />
        </div>
      )}
    </>
  );
}

const host = (url?: string) => (url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : "");

/** A product in a browser frame, with its phone screen beside it when there is one. */
export function Showcase({ url, screens, eager = false }: { url?: string; screens: Screens; eager?: boolean }) {
  return (
    <div className="showcase">
      <div className="frame">
        <div className="frame-bar" aria-hidden>
          <span />
          <span />
          <span />
          <em>{screens.label ?? host(url)}</em>
        </div>
        <Themed set={screens.desk} alt={screens.alt} eager={eager} />
      </div>
      {screens.phone && (
        <div className="phone-frame" aria-hidden>
          <Themed set={screens.phone} alt="" />
        </div>
      )}
    </div>
  );
}

/** Several products, one after another in the same frame, slowly. Without motion, the first one stays. */
export function Crossfade({ items }: { items: { url?: string; screens: Screens }[] }) {
  return (
    <div className="crossfade" style={{ ["--n" as string]: items.length }}>
      {items.map((it, i) => (
        <div key={it.screens.desk.light} className="crossfade-item" style={{ ["--i" as string]: i }} aria-hidden={i > 0}>
          <Showcase url={it.url} screens={it.screens} eager={i === 0} />
        </div>
      ))}
    </div>
  );
}

const S = "/img/shots/";
const DESK = { w: 800, h: 500 };
const PHONE = { w: 280, h: 606 };

/** Which screens show each product. Every one is a real screen of the live product. */
export const SCREENS: Record<string, Screens> = {
  ajo: {
    desk: { light: `${S}ajo-home-light`, dark: `${S}ajo-home-dark`, ...DESK },
    phone: { light: `${S}ajo-chat-light-phone`, dark: `${S}ajo-chat-dark-phone`, ...PHONE },
    alt: "Ajo's home screen: what you have paid this year, your next pot and what's coming up",
  },
  kyrier: {
    desk: { light: "/img/kyrier-inbox", dark: "/img/kyrier-inbox-dark", w: 1418, h: 855 },
    phone: { light: `${S}kyrier-site-phone`, ...PHONE },
    alt: "Kyrier Mail: one inbox for Gmail, Outlook, Yahoo, Zoho and any IMAP account",
    label: "Kyrier Mail",
  },
  beacon: {
    desk: { light: `${S}beacon-home-light`, dark: `${S}beacon-home-dark`, ...DESK },
    phone: { light: `${S}beacon-inc-light-phone`, dark: `${S}beacon-inc-dark-phone`, ...PHONE },
    alt: "Beacon's workspace for Kola Foods: seven healthy monitors across six global regions, 24-hour latency traces, and live status telemetry",
  },
  enuona: {
    desk: { light: `${S}enuona-home-light`, dark: `${S}enuona-home-dark`, ...DESK },
    phone: { light: `${S}enuona-phone-light`, dark: `${S}enuona-phone-dark`, ...PHONE },
    alt: "Enuona's estate console: today's visitors, priority-coded alarms, live site plan, and service-charge collection",
  },
  "world-book": {
    desk: { light: "/img/worldbook-window", w: 1440, h: 866 },
    phone: { light: `${S}worldbook-phone`, ...PHONE },
    alt: "The World Book reader: 631 pages with every link drawn",
    label: "The World Book reader",
  },
  fransunisoft: {
    desk: { light: `${S}fransunisoft`, ...DESK },
    phone: { light: `${S}fransunisoft-phone`, ...PHONE },
    alt: "Fransunisoft's home page",
  },
  movieverse: {
    desk: { light: `${S}movieverse-home-light`, dark: `${S}movieverse-home-dark`, ...DESK },
    phone: { light: `${S}movieverse-phone-light`, dark: `${S}movieverse-phone-dark`, ...PHONE },
    alt: "MovieVerse: editorial spotlight, regional availability, and explainable cosine-vector film recommendations",
  },
  hospital: {
    desk: { light: `${S}hospital`, ...DESK },
    phone: { light: `${S}hospital-phone`, ...PHONE },
    alt: "The hospital system's home page",
  },
};

/** More screens for a case page, each with what it shows. */
export const GALLERY: Record<string, { set: ShotSet; caption: string }[]> = {
  ajo: [
    { set: { light: `${S}ajo-chat-light`, dark: `${S}ajo-chat-dark`, ...DESK }, caption: "The circle's chat: everyone, or privately with anyone" },
    { set: { light: `${S}ajo-pay-light`, dark: `${S}ajo-pay-dark`, ...DESK }, caption: "Paying: three ways, and Paystack opens inside Ajo" },
    { set: { light: `${S}ajo-circle-light`, dark: `${S}ajo-circle-dark`, ...DESK }, caption: "A circle: who has paid, and who receives the pot" },
    { set: { light: `${S}ajo-coming-light`, dark: `${S}ajo-coming-dark`, ...DESK }, caption: "What's coming: the next 30 days in two figures" },
  ],
  beacon: [
    { set: { light: `${S}beacon-monitor-light`, dark: `${S}beacon-monitor-dark`, ...DESK }, caption: "A monitor in detail: 24-hour regional latency, assertion checks, and p95 response times" },
    { set: { light: `${S}beacon-status-light`, dark: `${S}beacon-status-dark`, ...DESK }, caption: "The public status page: 90-day component history and a SHA-256 seal anyone can verify" },
    { set: { light: `${S}beacon-alerts-light`, dark: `${S}beacon-alerts-dark`, ...DESK }, caption: "Alert & Payload Studio: exact email, Slack, Telegram and HMAC-signed webhook payloads" },
    { set: { light: `${S}beacon-audit-light`, dark: `${S}beacon-audit-dark`, ...DESK }, caption: "The sealed audit log: every incident and update chained by SHA-256" },
  ],
  enuona: [
    { set: { light: `${S}enuona-map-light`, dark: `${S}enuona-map-dark`, ...DESK }, caption: "Live estate: the compound drawn as an interactive spatial plan, with street filters and live alarms" },
    { set: { light: `${S}enuona-command-light`, dark: `${S}enuona-command-dark`, ...DESK }, caption: "The control room: four alarm priorities by colour, shape, number and word, with written step-by-step response" },
    { set: { light: `${S}enuona-gate-light`, dark: `${S}enuona-gate-dark`, ...DESK }, caption: "The gate kiosk: offline-capable pass verification, camera plate match, and private resident lookup" },
    { set: { light: `${S}enuona-resident-light`, dark: `${S}enuona-resident-dark`, ...DESK }, caption: "Every household: iPhone and Android visitor passes with an Adire doorway band, QR code, and WhatsApp bot" },
  ],
  movieverse: [
    { set: { light: `${S}movieverse-dossier-light`, dark: `${S}movieverse-dossier-dark`, ...DESK }, caption: "A film page: widescreen cinema stage, trailer lightbox, 6-country streaming availability, cast, and spoiler-shielded reviews" },
    { set: { light: `${S}movieverse-journal-light`, dark: `${S}movieverse-journal-dark`, ...DESK }, caption: "Taste profile: 6-axis SVG genre signature, 16-week viewing rhythm, half-star rating curve, and tailored recommendations" },
    { set: { light: `${S}movieverse-explore-light`, dark: `${S}movieverse-explore-dark`, ...DESK }, caption: "Where to watch: live streaming subscription, rental, and cinema availability across Nigeria, US, UK, Canada, France and South Africa" },
    { set: { light: `${S}movieverse-collections-light`, dark: `${S}movieverse-collections-dark`, ...DESK }, caption: "Curated film lists: ranked watch-orders with live search and a browser-verifiable SHA-256 integrity check" },
  ],
};
