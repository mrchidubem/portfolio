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

// links to a part of this page glide there (desktop.ts swaps in its smooth scroll)
document.addEventListener("click", (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]');
  const id = a?.getAttribute("href")!.split("#")[1];
  const target = id && id !== "main" && location.pathname === "/" ? document.getElementById(id) : null;
  if (!target) return;
  e.preventDefault();
  root.classList.add("all-rendered"); // lay out every section first, so the jump lands exactly on the target
  if (window.__glide) window.__glide(target);
  else target.scrollIntoView({ behavior: still ? "auto" : "smooth" });
  history.pushState(null, "", `#${id}`);
});

// phone tab bar: the tab for the part of the page on screen is lit
const tabs = [...document.querySelectorAll<HTMLAnchorElement>("[data-tab]")];
const light = (id: string) => tabs.forEach((t) => t.setAttribute("aria-current", String(t.dataset.tab === id)));
if (location.pathname.startsWith("/resume")) light("resume");
else if (location.pathname === "/") {
  const tabFor: Record<string, string> = { work: "work", about: "about", capabilities: "about", experience: "about", contact: "contact" };
  let current = "";
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const id = tabFor[e.target.id];
      if (e.isIntersecting) current = id; else if (current === id) current = "";
    }
    light(current);
  }, { rootMargin: "-45% 0px -50% 0px" });
  Object.keys(tabFor).forEach((id) => { const el = document.getElementById(id); if (el) seen.observe(el); });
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
