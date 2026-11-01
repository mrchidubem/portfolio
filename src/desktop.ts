// Loaded by client.ts only with a mouse or trackpad, and only when the visitor has not asked for less motion.
// The normal pointer is never hidden.
import Lenis from "lenis";

// 1. smooth scrolling; in-page links glide there through it
const lenis = new Lenis({ autoRaf: true, lerp: 0.13 });
window.__glide = (el) => lenis.scrollTo(el, { duration: 1.1 }); // it keeps the page's header spacing (scroll-padding-top) itself

// 2. over a project, a round label ("View", "Next") follows the pointer and says what a click does
const bubble = document.querySelector<HTMLElement>("[data-cursor]");
if (bubble) {
  const text = bubble.querySelector("span")!;
  let x = 0, y = 0, tx = 0, ty = 0, moving = false, over: HTMLElement | null = null;
  const step = () => {
    x += (tx - x) * 0.25; y += (ty - y) * 0.25;
    bubble.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    if (Math.abs(tx - x) + Math.abs(ty - y) > 0.2) requestAnimationFrame(step); else moving = false;
  };
  addEventListener("pointermove", (e) => {
    tx = e.clientX; ty = e.clientY;
    if (!over) { x = tx; y = ty; return; } // hidden: just keep its place under the pointer
    if (!moving) { moving = true; requestAnimationFrame(step); }
  }, { passive: true });
  document.addEventListener("pointerover", (e) => {
    const labelled = (e.target as Element).closest<HTMLElement>("[data-cursor-label]");
    if (labelled === over) return;
    over = labelled;
    if (over) { text.textContent = over.dataset.cursorLabel!; bubble.style.transform = `translate3d(${x}px, ${y}px, 0)`; bubble.setAttribute("data-label", ""); }
    else bubble.removeAttribute("data-label");
  });
  document.documentElement.addEventListener("pointerleave", () => { over = null; bubble.removeAttribute("data-label"); });
}

// 3. buttons that lean toward the pointer (the transform eases through a CSS transition)
for (const el of document.querySelectorAll<HTMLElement>("[data-magnetic]")) {
  let box: DOMRect;
  el.addEventListener("pointerenter", () => (box = el.getBoundingClientRect()));
  el.addEventListener("pointermove", (e) => {
    el.style.transform = `translate(${((e.clientX - box.left - box.width / 2) * 0.3).toFixed(1)}px, ${((e.clientY - box.top - box.height / 2) * 0.4).toFixed(1)}px)`;
  });
  el.addEventListener("pointerleave", () => (el.style.transform = ""));
}

// 4. the hero portrait tilts toward the pointer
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
