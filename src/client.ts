// The only script every visitor runs. React rendered each page at build time and the motion is CSS,
// so this handles live interactions: theme switching, sliding nav, mobile drawer, WAT clock, clipboard, and the browser invariant labs.
import "./index.css";

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const withMouse = matchMedia("(pointer: fine) and (min-width: 1000px)").matches && !still;

// Theme engine: syncs button aria-pressed and switches Light <-> Dark cleanly without page reload.
const themeButtons = $$<HTMLButtonElement>("[data-theme-toggle]");
const syncThemeButtons = () => {
  const dark = document.documentElement.dataset.theme === "dark";
  for (const b of themeButtons) b.setAttribute("aria-pressed", String(dark));
};
syncThemeButtons();
for (const b of themeButtons) {
  b.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {}
    syncThemeButtons();
    window.dispatchEvent(new CustomEvent("portfolio:theme", { detail: next }));
  });
}

const later = (el: Element, arm: () => void, play: () => void, margin = "0px 0px -20% 0px") => {
  if (still) return;
  const first = new IntersectionObserver((es) => {
    first.disconnect();
    const r = es[0].boundingClientRect;
    if (es[0].isIntersecting) return;
    if (r.width || r.height ? r.bottom <= 0 : !(el.checkVisibility?.() ?? true)) return;
    arm();
    const io = new IntersectionObserver((xs) => {
      if (xs.some((x) => x.isIntersecting)) {
        io.disconnect();
        play();
      }
    }, { rootMargin: margin });
    io.observe(el);
  });
  first.observe(el);
};

const whole = () => document.documentElement.classList.add("whole");
if (location.hash) whole();
document.addEventListener(
  "click",
  (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>("a[href*='#']");
    if (a && new URL(a.href).pathname === location.pathname) whole();
  },
  { capture: true },
);

// Lagos time (UTC+1 all year).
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
const hairline = () => header?.toggleAttribute("data-scrolled", scrollY > 8);
addEventListener("scroll", hairline, { passive: true });
requestAnimationFrame(() => requestAnimationFrame(hairline));

// Top bar sliding active mark (desktop lg+).
const mark = $("[data-nav-mark]");
const items = $$<HTMLAnchorElement>("[data-nav-item]");
const wide = matchMedia("(min-width: 1024px)");
let here: string | null = null;
const place = (id: string | null, instantly = false) => {
  here = id;
  const item = items.find((a) => a.dataset.navItem === id);
  for (const a of items) a.setAttribute("aria-current", String(a === item));
  if (!mark || !wide.matches) return;
  if (instantly) mark.style.transition = "none";
  mark.style.opacity = item ? "1" : "0";
  if (item) {
    mark.style.width = `${item.offsetWidth}px`;
    mark.style.translate = `${item.offsetLeft}px 0`;
  }
  if (instantly) requestAnimationFrame(() => requestAnimationFrame(() => mark.style.removeProperty("transition")));
};
const sections = $$("[data-nav-section]");
if (location.pathname.startsWith("/resume")) place("cv", true);
else if (location.pathname.startsWith("/work/") || location.pathname.startsWith("/writing/")) place("work", true);
else if (sections.length) {
  const seen = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) place((e.target as HTMLElement).dataset.navSection || null);
    },
    { rootMargin: "-38% 0px -55% 0px" },
  );
  sections.forEach((s) => seen.observe(s));
}
if (wide.matches) document.fonts?.ready.then(() => place(here, true));
wide.addEventListener("change", () => place(here, true));

// Mobile navigation drawer.
const menu = $("[data-menu]");
const menuToggle = $<HTMLButtonElement>("[data-menu-toggle]");
if (menu && menuToggle) {
  const word = $("[data-menu-word]", menuToggle)!;
  const open = (on: boolean) => {
    menu.hidden = !on;
    menuToggle.setAttribute("aria-expanded", String(on));
    word.textContent = on ? "Close" : "Menu";
    document.documentElement.style.overflow = on ? "hidden" : "";
  };
  menuToggle.addEventListener("click", () => open(Boolean(menu.hidden)));
  menu.addEventListener("click", (e) => {
    if ((e.target as Element).closest("a")) open(false);
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) {
      open(false);
      menuToggle.focus();
    }
  });
  wide.addEventListener("change", (e) => {
    if (e.matches) open(false);
  });
}

// Subtle pointer parallax on the hero stage.
const stage = $("[data-stage]");
if (stage && withMouse) {
  let frame = 0;
  let x = 0;
  let y = 0;
  addEventListener(
    "pointermove",
    (e) => {
      x = (e.clientX / innerWidth - 0.5) * 2;
      y = (e.clientY / innerHeight - 0.5) * 2;
      if (frame || scrollY > innerHeight) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        stage.style.setProperty("--mx", x.toFixed(3));
        stage.style.setProperty("--my", y.toFixed(3));
      });
    },
    { passive: true },
  );
}

// A button that shows and hides the panel it controls (the tools behind each skill).
for (const b of $$<HTMLButtonElement>("[data-toggle]")) {
  const panel = document.getElementById(b.getAttribute("aria-controls") ?? "");
  b.addEventListener("click", () => {
    const open = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", String(open));
    if (panel) panel.hidden = !open;
    b.parentElement?.classList.toggle("open", open);
  });
}

for (const b of $$<HTMLButtonElement>("[data-copy]")) {
  const label = b.textContent;
  b.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy!);
      b.textContent = "Copied to clipboard";
    } catch {
      b.textContent = b.dataset.copy!;
    }
    setTimeout(() => (b.textContent = label), 2000);
  });
}

// Live Edge Health Check (/status via Cloudflare Worker bindings).
const lives = $$("[data-live]");
if (lives.length) {
  fetch("/status")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((s: Record<string, boolean>) => {
      for (const el of lives) {
        const up = s[el.dataset.live!];
        const dot = $("[data-dot]", el)!;
        $("[data-said]", el)!.textContent = up ? "Up: checked just now" : "Not answering right now";
        dot.style.background = up ? "var(--color-live)" : "var(--color-ajo-deep)";
        dot.toggleAttribute("data-up", up);
      }
    })
    .catch(() => {});
}

const countTo = (el: HTMLElement, from: number, to: number, ms = 950, fmt = (n: number) => n.toLocaleString("en-US")) =>
  new Promise<void>((done) => {
    if (still) {
      el.textContent = fmt(to);
      done();
      return;
    }
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      el.textContent = fmt(Math.round(from + (to - from) * (1 - (1 - t) ** 3)));
      if (t < 1) requestAnimationFrame(step);
      else done();
    };
    requestAnimationFrame(step);
  });

// Lab 01: Ajo Idempotent Payout Lock (upright verification badge, zero paper rotation).
for (const box of $$("[data-pay]")) {
  const asked = $("[data-asked]", box)!;
  const paid = $("[data-paid]", box)!;
  const pool = $("[data-pool]", box)!;
  const said = $("[data-pay-said]", box)!;
  const row = $<HTMLElement>("[data-pot-row]", box)!;
  const stamp = $<HTMLElement>("[data-stamp]", box)!;
  const many = $<HTMLButtonElement>("[data-pay-many]", box)!;
  const reset = $<HTMLButtonElement>("[data-pay-reset]", box)!;
  const ready = said.textContent!;
  let claimed = false;
  let times = 0;
  let payments = 0;
  const paidRows = $$<HTMLTableRowElement>("tbody tr:not([data-pot-row])", box);
  let filling = false;
  let touched = false;
  const finishFill = () => {
    touched = true;
    if (!filling) return;
    filling = false;
    for (const r of paidRows) r.style.opacity = "";
    if (!claimed) pool.textContent = "₦50,000";
  };
  later(
    $("table", box)!,
    () => {
      if (touched) return;
      for (const r of paidRows) r.style.opacity = "0";
      pool.textContent = "₦0";
      filling = true;
    },
    () => {
      if (!filling) return;
      paidRows.forEach((r, i) =>
        setTimeout(() => {
          if (!filling) return;
          r.style.opacity = "";
          r.animate([{ opacity: 0, transform: "translateY(5px)" }, { opacity: 1, transform: "none" }], { duration: 240, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
          pool.textContent = `₦${((i + 1) * 10_000).toLocaleString("en-US")}`;
          if (i === paidRows.length - 1) filling = false;
        }, 140 + i * 140),
      );
    },
  );
  const claim = () => {
    times += 1;
    if (claimed) return false;
    claimed = true;
    payments += 1;
    return true;
  };
  const show = () => {
    paid.textContent = String(payments);
    pool.textContent = claimed ? "₦0" : "₦50,000";
    row.hidden = !claimed;
    stamp.hidden = !claimed;
    reset.hidden = !claimed;
  };
  const say = (text: string, refused: boolean) => {
    said.textContent = text;
    said.toggleAttribute("data-refused", refused);
  };
  const landed = () => {
    navigator.vibrate?.(18);
    if (still) return;
    stamp.animate([{ transform: "scale(0.95)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 200, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
    for (const n of [paid, pool]) n.animate([{ color: "var(--color-live)" }, { color: "var(--color-fg)" }], { duration: 900, easing: "ease-out" });
    for (const td of $$("td", row)) td.animate([{ backgroundColor: "rgb(16 185 129 / 0.16)" }, { backgroundColor: "transparent" }], { duration: 1100, easing: "ease-out" });
  };
  const refused = () => {
    navigator.vibrate?.([8, 40, 8]);
    if (still) return;
    stamp.animate(
      [-3, 3, -2, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })),
      { duration: 220, easing: "ease-out" },
    );
  };
  $("[data-pay-once]", box)!.addEventListener("click", () => {
    finishFill();
    const first = claim();
    asked.textContent = times.toLocaleString("en-US");
    show();
    say(first ? "Paid. ₦50,000 disbursed to Blessing, once." : "Refused. Cycle lock already held — zero duplicate payout.", !first);
    if (first) landed();
    else refused();
  });
  many.addEventListener("click", async () => {
    finishFill();
    many.disabled = true;
    const before = payments;
    const askedBefore = times;
    const answers = await Promise.all(Array.from({ length: 1000 }, async () => claim()));
    const got = answers.filter(Boolean).length;
    show();
    if (got) landed();
    say("Dispatching 1,000 concurrent payout claims…", false);
    await countTo(asked, askedBefore, times);
    say(`1,000 concurrent claims → ${payments - before === 1 ? "1 payout executed" : "0 additional payouts"}, ${(1000 - got).toLocaleString("en-US")} deterministically refused.`, !got);
    if (!got) refused();
    many.disabled = false;
  });
  reset.addEventListener("click", () => {
    claimed = false;
    times = 0;
    payments = 0;
    asked.textContent = "0";
    show();
    say(ready, false);
  });
}

// World Book PDF link overlay toggle.
for (const toggle of $$<HTMLButtonElement>("[data-book-toggle]")) {
  const page = $("[data-book]");
  if (!page) continue;
  const word = $("[data-book-word]", toggle)!;
  const off = word.textContent!;
  let touched = false;
  const set = (on: boolean) => {
    page.dataset.on = String(on);
    toggle.setAttribute("aria-pressed", String(on));
    word.textContent = on ? "Hide link regions" : off;
  };
  toggle.addEventListener("click", () => {
    touched = true;
    set(page.dataset.on !== "true");
  });
  later(
    page,
    () => {},
    () => {
      if (touched) return;
      setTimeout(() => !touched && set(true), 250);
      setTimeout(() => !touched && set(false), 2700);
    },
    "0px 0px -30% 0px",
  );
}

// Lab 03: Kyrier Protocol Normalization Engine.
for (const box of $$("[data-shape]")) {
  const buttons = $$<HTMLButtonElement>('[role="tab"]', box);
  const mails = $$("[data-mail]", box);
  const inbox = $("[data-inbox]", box);
  let auto = 0;
  let touched = false;
  const flash = (i: number) => {
    if (still) return;
    for (const m of $$(`#shape-${i} mark, pre:not([role]) mark`, box))
      m.animate(
        [
          { backgroundColor: "var(--mark-hot)", boxShadow: "0 0 0 2px var(--mark-bg)" },
          { backgroundColor: "var(--mark-bg)", boxShadow: "0 0 0 0 transparent" },
        ],
        { duration: 750, easing: "ease-out" },
      );
  };
  const select = (i: number, focus = false) => {
    buttons.forEach((b, k) => {
      b.setAttribute("aria-selected", String(k === i));
      b.tabIndex = k === i ? 0 : -1;
      document.getElementById(b.getAttribute("aria-controls")!)!.hidden = k !== i;
    });
    if (focus) buttons[i].focus();
    mails[i]?.classList.add("in");
    flash(i);
  };
  const stop = () => {
    if (auto) clearInterval(auto);
    auto = 0;
    for (const m of mails) m.classList.add("in");
  };
  const mine = () => {
    touched = true;
    stop();
  };
  stop();
  buttons.forEach((b, i) => {
    b.addEventListener("click", () => {
      mine();
      select(i);
    });
    b.addEventListener("keydown", (e) => {
      const n = buttons.length;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") mine();
      if (e.key === "ArrowRight") select((i + 1) % n, true);
      if (e.key === "ArrowLeft") select((i - 1 + n) % n, true);
    });
  });
  if (inbox)
    later(
      box,
      () => {
        if (touched) return;
        for (const m of mails) m.classList.remove("in");
        inbox.classList.add("armed");
      },
      () => {
        if (touched) return;
        let i = 0;
        select(0);
        auto = window.setInterval(() => {
          i += 1;
          if (i >= buttons.length) stop();
          else select(i);
        }, 2000);
      },
      "0px 0px -30% 0px",
    );
  const fact = (e: Event) => (e.target as Element).closest<HTMLElement>("mark")?.dataset.f;
  box.addEventListener("pointerover", (e) => {
    const f = fact(e);
    if (f) box.dataset.hot = f;
    else delete box.dataset.hot;
  });
  box.addEventListener("pointerleave", () => delete box.dataset.hot);
}

// Animated KPI counters on first scroll.
for (const dd of $$("[data-count]")) {
  const m = /^([\d,]+)(.*)$/.exec(dd.textContent!.trim());
  if (!m) continue;
  const to = Number(m[1].replace(/,/g, ""));
  const rest = m[2];
  const fmt = (n: number) => (m[1].includes(",") ? n.toLocaleString("en-US") : String(n)) + rest;
  later(dd, () => (dd.textContent = fmt(0)), () => countTo(dd, 0, to, 1000, fmt), "0px 0px -12% 0px");
}

for (const el of $$("[data-reveal]"))
  later(
    el,
    () => el.classList.add("wait"),
    () => {
      el.classList.add("go");
      el.classList.remove("wait");
    },
    "0px 0px -8% 0px",
  );

if (withMouse) {
  addEventListener("load", async () => {
    const { default: Lenis } = await import("lenis");
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1 });
    document.addEventListener("click", (e) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>("a[href*='#']");
      if (!a) return;
      const url = new URL(a.href);
      if (url.pathname !== location.pathname || !url.hash || url.hash === "#main") return;
      const target = document.getElementById(url.hash.slice(1));
      if (!target) return;
      e.preventDefault();
      const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      lenis.scrollTo(target.getBoundingClientRect().top + scrollY - pad - margin, {
        duration: 1.05,
        easing: (x: number) => 1 - (1 - x) ** 3,
        onComplete: () => {
          const off = target.getBoundingClientRect().top - pad - margin;
          if (Math.abs(off) > 2) lenis.scrollTo(scrollY + off, { duration: 0.35 });
          target.classList.remove("arrive");
          void target.offsetWidth;
          target.classList.add("arrive");
        },
      });
      history.pushState(null, "", url.hash);
    });
  });
}

const graph = $("[data-graph]");
if (graph) {
  const near = new IntersectionObserver(
    (es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      near.disconnect();
      void import("./graph").then((m) => m.mount(graph, still, later));
    },
    { rootMargin: "700px 0px 700px 0px" },
  );
  near.observe(graph);
}

const seal = $("[data-seal]");
if (seal) {
  const near = new IntersectionObserver(
    (es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      near.disconnect();
      void import("./seal").then((m) => m.mount(seal, still));
    },
    { rootMargin: "600px 0px 600px 0px" },
  );
  near.observe(seal);
}
