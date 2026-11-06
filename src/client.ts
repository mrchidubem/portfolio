// The only script every visitor runs. React rendered each page at build time and the motion is CSS,
// so this is just the parts that respond: the clock, copying the address, and the things you can test.
import "./index.css";

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Lagos time, wherever the visitor is. Lagos is UTC+1 all year, so plain arithmetic is exact.
const clocks = $$("[data-clock]");
const two = (n: number) => String(n).padStart(2, "0");
const tick = () => {
  const t = new Date(Date.now() + 3_600_000);
  for (const c of clocks) c.textContent = `${two(t.getUTCHours())}:${two(t.getUTCMinutes())}`;
};
if (clocks.length) {
  tick();
  setInterval(tick, 15_000);
}

const header = $("[data-header]");
addEventListener("scroll", () => header?.toggleAttribute("data-scrolled", scrollY > 8), { passive: true });

const withMouse = matchMedia("(pointer: fine) and (min-width: 1000px)").matches && !still;

// With a mouse, the page melts between paper and ink as each chapter takes the screen. On a phone each chapter is a plain block.
const toned = $$("[data-tone]");
if (withMouse && toned.length) {
  const root = document.documentElement;
  // Registered here, not in the stylesheet: it's what lets the colours fade, and a phone shouldn't carry the cost.
  const tokens = { "--color-bg": "#ffffff", "--color-raised": "#f4f4f3", "--color-line": "#dcdcdc", "--color-line-strong": "#a6a6a6", "--color-fg": "#0b0b0b", "--color-fg-2": "#3a3a3a", "--color-muted": "#646464" };
  for (const [name, initialValue] of Object.entries(tokens)) {
    try {
      CSS.registerProperty({ name, syntax: "<color>", inherits: true, initialValue });
    } catch {
      // already registered, or an older browser: the colours change without the fade
    }
  }
  root.classList.add("tones");
  root.dataset.tone = "paper";
  const seen = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) root.dataset.tone = (e.target as HTMLElement).dataset.tone!;
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );
  toned.forEach((s) => seen.observe(s));
}

// With a mouse, the wheel glides. It loads after the page, so it never holds the first paint up.
if (withMouse) {
  addEventListener("load", async () => {
    const { default: Lenis } = await import("lenis");
    const lenis = new Lenis({ autoRaf: true, lerp: 0.11 });
    document.addEventListener("click", (e) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>("a[href*='#']");
      if (!a) return;
      const url = new URL(a.href);
      if (url.pathname !== location.pathname || !url.hash || url.hash === "#main") return;
      const target = document.querySelector<HTMLElement>(url.hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: 68 }); // land right under the bar: the page's own spacing counts twice otherwise
      history.pushState(null, "", url.hash);
    });
  });
}

for (const b of $$<HTMLButtonElement>("[data-copy]")) {
  const label = b.textContent;
  b.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy!);
      b.textContent = "Copied";
    } catch {
      b.textContent = b.dataset.copy!;
    }
    setTimeout(() => (b.textContent = label), 2000);
  });
}

// phone tab bar: the page, or the part of the home page, on screen is lit
const tabs = $$<HTMLAnchorElement>("[data-tab]");
const light = (id: string) => tabs.forEach((t) => t.setAttribute("aria-current", String(t.dataset.tab === id)));
if (location.pathname.startsWith("/resume")) light("cv");
else if (location.pathname.startsWith("/work/")) light("work");
else if (location.pathname === "/") {
  light("home");
  let current = "home";
  const tabOf = new Map<Element, string>();
  for (const id of ["work", "contact"]) {
    const s = document.getElementById(id);
    if (s) tabOf.set(s, id);
  }
  const seen = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const tab = tabOf.get(e.target)!;
        if (e.isIntersecting) current = tab;
        else if (current === tab) current = "home";
      }
      light(current);
    },
    { rootMargin: "-35% 0px -55% 0px" },
  );
  tabOf.forEach((_, s) => seen.observe(s));
}

// The live row. It says "up" only when a real check came back saying so; until then it stays honest.
const lives = $$("[data-live]");
if (lives.length) {
  fetch("/status")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((s: Record<string, boolean>) => {
      for (const el of lives) {
        const up = s[el.dataset.live!];
        $("[data-said]", el)!.textContent = up ? "Up: checked just now" : "Not answering right now";
        $("[data-dot]", el)!.style.background = up ? "var(--color-live)" : "var(--color-ajo-deep)";
      }
    })
    .catch(() => {}); // no answer: it keeps saying "Check it yourself"
}

// Try to pay twice. The same rule as Ajo's, small: whoever claims the cycle first pays, and everyone after is refused.
for (const box of $$("[data-pay]")) {
  const asked = $("[data-asked]", box)!;
  const paid = $("[data-paid]", box)!;
  const pool = $("[data-pool]", box)!;
  const said = $("[data-pay-said]", box)!;
  const row = $<HTMLElement>("[data-pot-row]", box)!;
  const stamp = $<HTMLElement>("[data-stamp]", box)!;
  const many = $<HTMLButtonElement>("[data-pay-many]", box)!;
  let claimed = false;
  let times = 0;
  let payments = 0;
  const claim = () => {
    times += 1;
    if (claimed) return false;
    claimed = true;
    payments += 1;
    return true;
  };
  const show = () => {
    asked.textContent = times.toLocaleString("en-US");
    paid.textContent = String(payments);
    pool.textContent = claimed ? "₦0" : "₦50,000";
    row.hidden = !claimed;
    stamp.hidden = !claimed;
  };
  const nudge = () => {
    if (!still) stamp.animate([{ transform: "rotate(-7deg) scale(1.16)" }, { transform: "rotate(-7deg) scale(1)" }], { duration: 240, easing: "ease-out" });
  };
  $("[data-pay-once]", box)!.addEventListener("click", () => {
    const first = claim();
    show();
    said.textContent = first ? "Paid. ₦50,000 went to Blessing, once." : "Refused. This cycle's pot has already gone.";
    nudge();
  });
  many.addEventListener("click", async () => {
    many.disabled = true;
    const before = payments;
    const answers = await Promise.all(Array.from({ length: 1000 }, async () => claim()));
    const got = answers.filter(Boolean).length;
    show();
    said.textContent = `1,000 tries. ${payments - before === 1 ? "1 payment" : "0 more payments"}, and ${(1000 - got).toLocaleString("en-US")} refused.`;
    nudge();
    many.disabled = false;
  });
}

// The links on the page of the book: invisible until asked for, as they are in the book itself.
for (const toggle of $$<HTMLButtonElement>("[data-book-toggle]")) {
  const page = $("[data-book]")!;
  const word = $("[data-book-word]", toggle)!;
  const off = word.textContent!;
  toggle.addEventListener("click", () => {
    const on = page.dataset.on !== "true";
    page.dataset.on = String(on);
    toggle.setAttribute("aria-pressed", String(on));
    word.textContent = on ? "Hide them again" : off;
  });
}

// One shape from many: tabs that behave like tabs, keyboard included.
for (const box of $$("[data-shape]")) {
  const buttons = $$<HTMLButtonElement>('[role="tab"]', box);
  const select = (i: number, focus = false) => {
    buttons.forEach((b, k) => {
      b.setAttribute("aria-selected", String(k === i));
      b.tabIndex = k === i ? 0 : -1;
      document.getElementById(b.getAttribute("aria-controls")!)!.hidden = k !== i;
    });
    if (focus) buttons[i].focus();
  };
  buttons.forEach((b, i) => {
    b.addEventListener("click", () => select(i));
    b.addEventListener("keydown", (e) => {
      const n = buttons.length;
      if (e.key === "ArrowRight") select((i + 1) % n, true);
      if (e.key === "ArrowLeft") select((i - 1 + n) % n, true);
    });
  });
}
