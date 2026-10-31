// The only script visitors download (about 1 KB): no framework runs in the browser. The pages are complete HTML
// already; this adds the reveal on scroll, the copy button, the Lagos clock, the header state and the pointer light.
import "./index.css";

const root = document.documentElement;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

// reveal on scroll
const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
if (still || !("IntersectionObserver" in window)) items.forEach((el) => el.classList.add("in"));
else {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  items.forEach((el) => io.observe(el));
}

// header gets a backdrop once the page moves
const header = document.querySelector("header");
const onScroll = () => header?.toggleAttribute("data-scrolled", scrollY > 8);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

// copy the email address, with a visible answer either way
document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((btn) => btn.addEventListener("click", async () => {
  const label = btn.textContent;
  try { await navigator.clipboard.writeText(btn.dataset.copy!); btn.textContent = "Copied"; }
  catch { btn.textContent = btn.dataset.copy!; }
  setTimeout(() => (btn.textContent = label), 1800);
}));

// local time in Lagos
const clocks = document.querySelectorAll<HTMLElement>("[data-clock]");
const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Lagos" });
const tick = () => clocks.forEach((c) => (c.textContent = fmt.format(new Date())));
if (clocks.length) { tick(); setInterval(tick, 30_000); }

// a soft light that follows the pointer (desktop only), drawn once per frame at most
const spot = document.querySelector<HTMLElement>(".spot");
if (spot && !still && matchMedia("(pointer: fine)").matches) {
  let frame = 0;
  addEventListener("pointermove", (e) => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => { spot.style.setProperty("--x", e.clientX + "px"); spot.style.setProperty("--y", e.clientY + "px"); });
  }, { passive: true });
}

// the phone menu closes after a choice, or on Escape
const menu = document.querySelector<HTMLDetailsElement>("[data-menu]");
menu?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.removeAttribute("open")));
addEventListener("keydown", (e) => { if (e.key === "Escape") menu?.removeAttribute("open"); });

root.classList.add("ready");
