// The only script every visitor runs. React rendered each page at build time and the scroll motion is CSS,
// so this stays small. Extras load as their own files: desktop.ts with a mouse, aurora.ts once the page has loaded.
import "./index.css";

declare global { interface Window { __ready?: boolean; __glide?: (el: HTMLElement) => void } }
window.__ready = true; // the page stops waiting (index.html shows everything if this script never arrives)

const root = document.documentElement;
const fine = matchMedia("(pointer: fine)").matches;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Lagos time, wherever the visitor is. Lagos is UTC+1 all year (no daylight saving), so plain arithmetic is exact
// and skips the time-zone database, which costs a phone tens of milliseconds the first time.
const clocks = document.querySelectorAll<HTMLElement>("[data-clock]");
const two = (n: number) => String(n).padStart(2, "0");
const tick = () => { const t = new Date(Date.now() + 3_600_000); clocks.forEach((c) => (c.textContent = `${two(t.getUTCHours())}:${two(t.getUTCMinutes())}`)); };
if (clocks.length) { tick(); setInterval(tick, 15_000); }

// the header turns to glass once the page moves (not read at start: that would force an early layout;
// a page restored mid-scroll fires a scroll event anyway)
const header = document.querySelector("header");
addEventListener("scroll", () => header?.toggleAttribute("data-scrolled", scrollY > 8), { passive: true });

// copy the email address
for (const b of document.querySelectorAll<HTMLButtonElement>("[data-copy]")) {
  const label = b.textContent;
  b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy!); b.textContent = "Copied"; }
    catch { b.textContent = b.dataset.copy!; }
    setTimeout(() => (b.textContent = label), 2000);
  });
}

// On phones the home page is the app layout, whose parts have their own ids (p-work, p-contact…): a link to #work
// finds them too. Links to a part of the page glide there (desktop.ts swaps in its smooth scroll); "Home" on the
// home page glides to the top.
const phone = matchMedia("(max-width: 767.98px)");
const alias: Record<string, string> = { work: "p-work", about: "p-about", contact: "p-contact", experience: "p-experience", capabilities: "p-what" };
const find = (id: string) => document.getElementById(phone.matches && alias[id] ? alias[id] : id);
const glide = (el: HTMLElement) => {
  root.classList.add("all-rendered"); // lay out every section first, so the jump lands exactly on the target
  if (window.__glide) window.__glide(el);
  else el.scrollIntoView({ behavior: still ? "auto" : "smooth" });
};
document.addEventListener("click", (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
  if (!a || location.pathname !== "/") return;
  const href = a.getAttribute("href")!;
  if (href === "/") { e.preventDefault(); glide(document.body); history.pushState(null, "", "/"); return; }
  if (!href.startsWith("#") && !href.startsWith("/#")) return;
  const id = href.split("#")[1];
  const target = id && id !== "main" ? find(id) : null;
  if (!target) return;
  e.preventDefault();
  glide(target);
  history.pushState(null, "", `#${id}`);
});
if (location.pathname === "/" && location.hash && phone.matches) {
  const t = find(location.hash.slice(1));
  if (t) requestAnimationFrame(() => t.scrollIntoView());
}

// phone tab bar: the tab for the page, or the part of the home page, on screen is lit
const tabs = [...document.querySelectorAll<HTMLAnchorElement>("[data-tab]")];
const light = (id: string) => tabs.forEach((t) => t.setAttribute("aria-current", String(t.dataset.tab === id)));
if (location.pathname.startsWith("/resume")) light("cv");
else if (location.pathname.startsWith("/work/")) light("work");
else if (location.pathname === "/") {
  light("home");
  const tabOf = new Map<Element, string>();
  for (const [id, tab] of [["p-work", "work"], ["p-contact", "contact"]]) { const s = document.getElementById(id)?.closest("section"); if (s) tabOf.set(s, tab); }
  let current = "home";
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) { const tab = tabOf.get(e.target)!; if (e.isIntersecting) current = tab; else if (current === tab) current = "home"; }
    light(current);
  }, { rootMargin: "-35% 0px -55% 0px" });
  tabOf.forEach((_, s) => seen.observe(s));
}

// where the browser cannot link motion to the scroll itself, blocks fade in as they arrive
if (!still && !CSS.supports("animation-timeline: view()")) {
  const arrive = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.setAttribute("data-in", ""); arrive.unobserve(e.target); }
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll("[data-reveal]").forEach((el) => arrive.observe(el));
}

// Results count up to their true value when they come into view. The real number is already in the page;
// a number that is on screen from the start is left alone. (The observer reports positions after layout,
// so nothing here forces the browser to lay the page out early.)
const counters = document.querySelectorAll<HTMLElement>("[data-count]");
if (!still && counters.length) {
  const shown = (n: number, commas: boolean) => (commas ? n.toLocaleString("en-US") : String(n));
  const parse = (el: HTMLElement) => {
    const [, digits, rest] = el.textContent!.match(/^([\d,]+)(.*)$/) ?? [];
    return digits ? { end: Number(digits.replaceAll(",", "")), rest, commas: digits.includes(",") } : null;
  };
  const targets = new Map<Element, NonNullable<ReturnType<typeof parse>>>();
  const run = (el: Element) => {
    const { end, rest, commas } = targets.get(el)!, t0 = performance.now();
    const frame = (now: number) => {
      const k = Math.min(1, (now - t0) / 1600);
      el.textContent = shown(Math.round(end * (1 - (1 - k) ** 3)), commas) + rest;
      if (k < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!targets.has(e.target)) { // first report: decide whether this number will count up
        const t = parse(e.target as HTMLElement);
        if (!t || e.isIntersecting) { seen.unobserve(e.target); continue; }
        targets.set(e.target, t);
        e.target.textContent = shown(0, t.commas) + t.rest;
      } else if (e.isIntersecting && e.intersectionRatio >= 0.6) { seen.unobserve(e.target); run(e.target); }
    }
  }, { threshold: [0, 0.6] });
  counters.forEach((el) => seen.observe(el));
}

// the hero showcase: a new project every 5 seconds (paused while the pointer is on it), dots to jump
const show = document.querySelector<HTMLElement>("[data-slides]");
if (show) {
  const data = JSON.parse(show.querySelector("[data-slide-data]")!.textContent!) as { slug: string; name: string; line: string }[];
  const imgs = [...show.querySelectorAll<HTMLElement>("[data-slide]")], dots = [...show.querySelectorAll<HTMLButtonElement>("[data-slide-dot]")];
  const title = show.querySelector("[data-slide-title]")!, line = show.querySelector("[data-slide-line]")!, bar = show.querySelector("[data-slide-name]")!, link = show.querySelector<HTMLAnchorElement>("[data-slide-link]")!;
  let at = 0, hold = false;
  const go = (n: number) => {
    at = (n + imgs.length) % imgs.length;
    imgs.forEach((im, k) => { if (im instanceof HTMLImageElement) im.loading = "eager"; im.classList.toggle("opacity-0", k !== at); im.classList.toggle("opacity-100", k === at); });
    dots.forEach((d, k) => d.setAttribute("aria-pressed", String(k === at)));
    title.textContent = bar.textContent = data[at].name;
    line.textContent = `${data[at].line} · View case study`;
    link.href = `/work/${data[at].slug}`;
  };
  let timer = 0;
  const tick = () => { clearInterval(timer); if (!still) timer = window.setInterval(() => { if (!hold && !document.hidden) go(at + 1); }, 5000); };
  dots.forEach((d, k) => d.addEventListener("click", () => { go(k); tick(); })); // a chosen project stays a full 5 seconds
  show.addEventListener("pointerenter", () => (hold = true));
  show.addEventListener("pointerleave", () => (hold = false));
  tick();
}

// cards whose border lights up under the pointer
if (fine) {
  for (const card of document.querySelectorAll<HTMLElement>("[data-spot]")) {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  }
}

// with a mouse: smooth scrolling, the cursor, magnetic buttons
if (fine && !still) import("./desktop");

// With a mouse, the hero's WebGL light field starts once the page has finished loading (unless the visitor saves
// data). Phones keep the CSS light: preparing a shader can freeze a phone for a moment, and that is never worth it.
const canvas = document.querySelector<HTMLCanvasElement>("[data-aurora]");
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
if (canvas && fine && !still && !saveData) {
  const go = () => import("./aurora").then((m) => m.aurora(canvas));
  const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 2000 }) : setTimeout(go, 300));
  if (document.readyState === "complete") idle(); else addEventListener("load", idle, { once: true });
}
