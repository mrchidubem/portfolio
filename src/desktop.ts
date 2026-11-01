// Loaded by client.ts only with a mouse or trackpad, and only when the visitor has not asked for less motion.
import Lenis from "lenis";

// 1. smooth scrolling; in-page links glide there through it
const lenis = new Lenis({ autoRaf: true, lerp: 0.11 });
window.__glide = (el) => lenis.scrollTo(el, { offset: -88, duration: 1.4 });

// 2. the marquee speeds up with the scroll, then settles back
const marquee = document.querySelector<HTMLElement>("[data-marquee]")?.getAnimations()[0];
if (marquee) {
  let rate = 1, settling = false;
  const settle = () => {
    rate += (1 - rate) * 0.06;
    marquee.playbackRate = rate;
    if (rate > 1.01) requestAnimationFrame(settle);
    else { marquee.playbackRate = 1; settling = false; }
  };
  lenis.on("scroll", ({ velocity }: Lenis) => {
    rate = Math.max(rate, 1 + Math.min(Math.abs(velocity) / 5, 6));
    if (!settling) { settling = true; requestAnimationFrame(settle); }
  });
}

// 3. a cursor that follows the pointer and says what a click does ("View", "Next")
const dot = document.querySelector<HTMLElement>("[data-cursor]");
if (dot) {
  const text = dot.querySelector("span")!;
  document.documentElement.classList.add("has-cursor");
  let x = 0, y = 0, tx = 0, ty = 0, moving = false, shown = false;
  const step = () => {
    x += (tx - x) * 0.24; y += (ty - y) * 0.24;
    dot.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    if (Math.abs(tx - x) + Math.abs(ty - y) > 0.2) requestAnimationFrame(step); else moving = false;
  };
  addEventListener("pointermove", (e) => {
    tx = e.clientX; ty = e.clientY;
    if (!shown) { x = tx; y = ty; shown = true; dot.style.opacity = "1"; }
    if (!moving) { moving = true; requestAnimationFrame(step); }
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { dot.style.opacity = "0"; shown = false; });
  document.addEventListener("pointerover", (e) => {
    const t = e.target as Element;
    const labelled = t.closest<HTMLElement>("[data-cursor-label]");
    if (labelled) { text.textContent = labelled.dataset.cursorLabel!; dot.setAttribute("data-label", ""); dot.removeAttribute("data-hover"); return; }
    dot.removeAttribute("data-label");
    dot.toggleAttribute("data-hover", !!t.closest("a, button"));
  });
}

// 4. buttons that lean toward the pointer (the transform eases through a CSS transition)
for (const el of document.querySelectorAll<HTMLElement>("[data-magnetic]")) {
  let box: DOMRect;
  el.addEventListener("pointerenter", () => (box = el.getBoundingClientRect()));
  el.addEventListener("pointermove", (e) => {
    el.style.transform = `translate(${((e.clientX - box.left - box.width / 2) * 0.3).toFixed(1)}px, ${((e.clientY - box.top - box.height / 2) * 0.4).toFixed(1)}px)`;
  });
  el.addEventListener("pointerleave", () => (el.style.transform = ""));
}

// 5. the hero portrait tilts toward the pointer
const card = document.querySelector<HTMLElement>("[data-tilt]");
const hero = document.querySelector<HTMLElement>("[data-hero]");
if (card && hero) {
  let queued = false, px = 0, py = 0;
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    px = (e.clientX - r.left) / r.width - 0.5; py = (e.clientY - r.top) / r.height - 0.5;
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { card.style.transform = `perspective(1000px) rotateX(${(-py * 9).toFixed(2)}deg) rotateY(${(px * 12).toFixed(2)}deg)`; queued = false; });
  });
  hero.addEventListener("pointerleave", () => (card.style.transform = ""));
}
