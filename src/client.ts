// The only script every visitor runs. React rendered each page at build time and the motion is CSS,
// so this is just the parts that respond: the top bar, the phone menu, the clock, copying the address, and the things you can test.
// With a mouse the wheel glides; everything else answers what the visitor does, or plays once when they reach it.
import "./index.css";

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const withMouse = matchMedia("(pointer: fine) and (min-width: 1000px)").matches && !still;

// Below the fold when the page opens? Then it waits, and plays once when it's reached. The browser's own first layout
// decides which (an IntersectionObserver), so nothing here forces an extra layout of the page while it loads.
const later = (el: Element, arm: () => void, play: () => void, margin = "0px 0px -20% 0px") => {
  if (still) return;
  const first = new IntersectionObserver((es) => {
    first.disconnect();
    const r = es[0].boundingClientRect;
    // on screen, above it, or not shown at all on this screen size: it stays exactly as it is.
    // (A part far down the page has no size yet because it isn't laid out until it's near; that one waits like the rest.)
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

// Parts far down the page aren't laid out until they're near (index.css, .part). A jump to a place on the page lays them
// all out first, in the same moment, so it lands exactly where it should; so does opening the page at a place.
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
const hairline = () => header?.toggleAttribute("data-scrolled", scrollY > 8);
addEventListener("scroll", hairline, { passive: true });
// reading the scroll position while the page is still loading would force a layout of the whole page, so wait for its first frame
requestAnimationFrame(() => requestAnimationFrame(hairline));

// The top bar: one mark slides to the part of the page you're in. Phones have no top-bar links, so they measure nothing.
const mark = $("[data-nav-mark]");
const items = $$<HTMLAnchorElement>("[data-nav-item]");
const wide = matchMedia("(min-width: 768px)");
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
    { rootMargin: "-40% 0px -55% 0px" },
  );
  sections.forEach((s) => seen.observe(s));
}
if (wide.matches) document.fonts?.ready.then(() => place(here, true));
wide.addEventListener("change", () => place(here, true));

// The phone menu.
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

// The first screen: with a mouse, the layers of real work shift a few pixels as the pointer moves, each by its own depth.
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

// The live row. It says "up" only when a real check came back saying so; until then it stays honest.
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
    .catch(() => {}); // no answer: it keeps saying "Check it yourself"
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

// Try to pay twice. The same rule as Ajo's, small: whoever claims the cycle first pays, and everyone after is refused.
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
  // the book fills in line by line the first time you reach it, and the pool counts up with it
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
          r.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
          pool.textContent = `₦${((i + 1) * 10_000).toLocaleString("en-US")}`;
          if (i === paidRows.length - 1) filling = false;
        }, 150 + i * 150),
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
  // the pot goes out once: the stamp lands and the new line in the book lights up
  const landed = () => {
    navigator.vibrate?.(18);
    if (still) return;
    stamp.animate([{ transform: "rotate(-7deg) scale(1.3)", opacity: 0 }, { transform: "rotate(-7deg) scale(1)", opacity: 1 }], { duration: 220, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
    for (const n of [paid, pool]) n.animate([{ color: "var(--color-ajo-deep)" }, { color: "var(--color-fg)" }], { duration: 900, easing: "ease-out" });
    for (const td of $$("td", row)) td.animate([{ backgroundColor: "rgb(255 106 61 / 0.22)" }, { backgroundColor: "transparent" }], { duration: 1100, easing: "ease-out" });
  };
  // asked again: the stamp holds its ground
  const refused = () => {
    navigator.vibrate?.([8, 40, 8]);
    if (still) return;
    stamp.animate(
      [-3, 3, -2, 2, 0].map((x) => ({ transform: `rotate(-7deg) translateX(${x}px)` })),
      { duration: 220, easing: "ease-out" },
    );
  };
  $("[data-pay-once]", box)!.addEventListener("click", () => {
    finishFill();
    const first = claim();
    asked.textContent = times.toLocaleString("en-US");
    show();
    say(first ? "Paid. ₦50,000 went to Blessing, once." : "Refused. This cycle’s pot has already gone.", !first);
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
    say("Asking 1,000 times at once…", false);
    await countTo(asked, askedBefore, times);
    say(`1,000 tries. ${payments - before === 1 ? "1 payment" : "0 more payments"}, and ${(1000 - got).toLocaleString("en-US")} refused.`, !got);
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

// The links on the page of the book: invisible until asked for, as they are in the book itself.
for (const toggle of $$<HTMLButtonElement>("[data-book-toggle]")) {
  const page = $("[data-book]")!;
  const word = $("[data-book-word]", toggle)!;
  const off = word.textContent!;
  let touched = false;
  const set = (on: boolean) => {
    page.dataset.on = String(on);
    toggle.setAttribute("aria-pressed", String(on));
    word.textContent = on ? "Hide them again" : off;
  };
  toggle.addEventListener("click", () => {
    touched = true;
    set(page.dataset.on !== "true");
  });
  // the first time the page comes into view, its links sweep across it and away again: invisible, but there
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

// One shape from many: tabs that behave like tabs, keyboard included. Point at a fact and it lights up on both sides.
for (const box of $$("[data-shape]")) {
  const buttons = $$<HTMLButtonElement>('[role="tab"]', box);
  const mails = $$("[data-mail]", box);
  const inbox = $("[data-inbox]", box);
  let auto = 0;
  let touched = false;
  // each provider's facts light up on both sides, and its mail lands in the one inbox
  const flash = (i: number) => {
    if (still) return;
    for (const m of $$(`#shape-${i} mark, pre:not([role]) mark`, box))
      m.animate([{ backgroundColor: "#c8f135", boxShadow: "0 0 0 3px rgb(200 241 53 / 0.45)" }, { backgroundColor: "rgb(200 241 53 / 0.5)", boxShadow: "0 0 0 0 transparent" }], { duration: 900, easing: "ease-out" });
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
  // the first time it comes into view, it walks through the providers by itself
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

// The numbers count up the first time they're reached: 1,846 links, 317 tests.
for (const dd of $$("[data-count]")) {
  const m = /^([\d,]+)(.*)$/.exec(dd.textContent!.trim());
  if (!m) continue;
  const to = Number(m[1].replace(/,/g, ""));
  const rest = m[2];
  const fmt = (n: number) => (m[1].includes(",") ? n.toLocaleString("en-US") : String(n)) + rest;
  later(dd, () => (dd.textContent = fmt(0)), () => countTo(dd, 0, to, 1000, fmt), "0px 0px -12% 0px");
}

// Pictures and panels arrive once, quickly, as they're reached. Anything already on screen just stays.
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

// With a mouse, the wheel glides. It loads after the page, so it never holds the first paint up.
// A link to a place on the page glides there too, and the proof it points at greets you when you land.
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
        duration: 1.1,
        easing: (x: number) => 1 - (1 - x) ** 3,
        onComplete: () => {
          // parts on the way were laid out as they came near, so the place may have moved a little: settle exactly on it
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

// The World Book's links, all 1,846 of them, drawn from the book's own data. Nothing of it loads or runs
// until the section is close, so the page opens as fast as it did without it.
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
