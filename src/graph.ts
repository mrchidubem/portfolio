// Every link in The World Book (1,846 arcs across 631 pages), drawn from src/book-graph.json.
// Theme-reactive: adapts ink, axis, and highlight accents cleanly between Light and Dark themes.

type Graph = { pages: number; links: number[]; parts: [string, number][] };
type Later = (el: Element, arm: () => void, play: () => void, margin?: string) => void;

const PAD = 4;
const AXIS = 26;

export async function mount(fig: HTMLElement, still: boolean, later: Later) {
  const g = (await import("./book-graph.json")).default as unknown as Graph;
  const canvas = fig.querySelector("canvas")!;
  const label = fig.querySelector<HTMLElement>("[data-graph-label]")!;
  const ctx = canvas.getContext("2d")!;
  const n = g.links.length / 2;
  const from = (i: number) => g.links[2 * i];
  const to = (i: number) => g.links[2 * i + 1];
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => from(a) - from(b) || to(a) - to(b));
  const outs = new Array<number>(g.pages).fill(0);
  const ins = new Array<number>(g.pages).fill(0);
  for (let i = 0; i < n; i++) {
    outs[from(i)] += 1;
    ins[to(i)] += 1;
  }
  const partOf = (p: number) => {
    let k = 0;
    for (let i = 0; i < g.parts.length; i++) if (g.parts[i][1] <= p) k = i;
    return k;
  };
  const code = (title: string) => title.split("·")[0].replace("World", "").trim();
  fig.dataset.links = String(n);

  const isDark = () => document.documentElement.dataset.theme === "dark";
  const inkRgb = () => (isDark() ? "226 232 240" : "15 23 42");
  const accent = () => (isDark() ? "#ff784f" : "#c9320f");
  const tickLabel = () => (isDark() ? "#94a3b8" : "#64748b");

  let W = 0;
  let H = 0;
  let hot = -1;
  let frame = 0;
  let running = 0;
  const x = (p: number) => PAD + ((p + 0.5) * (W - 2 * PAD)) / g.pages;
  const mid = () => Math.round((H - AXIS) / 2) + 0.5;

  const size = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const arc = (i: number) => {
    const a = from(i);
    const z = to(i);
    const b = mid();
    ctx.beginPath();
    if (a === z) {
      ctx.moveTo(x(a), b - 3);
      ctx.lineTo(x(a), b - 8);
    } else {
      const side = z > a ? -1 : 1;
      const rise = ((H - AXIS) / 2 - 4) * (Math.abs(z - a) / (g.pages - 1)) ** 0.72;
      const c = rise / 0.75;
      ctx.moveTo(x(a), b);
      ctx.bezierCurveTo(x(a), b + side * c, x(z), b + side * c, x(z), b);
    }
    ctx.stroke();
  };

  const frameLines = () => {
    const b = mid();
    const ink = inkRgb();
    const acc = accent();
    ctx.lineWidth = 1;
    ctx.strokeStyle = `rgb(${ink} / 0.28)`;
    ctx.beginPath();
    ctx.moveTo(x(0) - 1, b);
    ctx.lineTo(x(g.pages - 1) + 1, b);
    ctx.stroke();
    const axis = H - AXIS + 6.5;
    ctx.strokeStyle = `rgb(${ink} / 0.18)`;
    ctx.beginPath();
    ctx.moveTo(x(0) - 1, axis);
    ctx.lineTo(x(g.pages - 1) + 1, axis);
    ctx.stroke();
    ctx.font = '11px "Plex Mono", ui-monospace, Consolas, monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    let last = -Infinity;
    g.parts.forEach(([title, start], k) => {
      const px = Math.round(x(start) - (W - 2 * PAD) / g.pages / 2) + 0.5;
      const on = hot >= 0 && partOf(hot) === k;
      ctx.strokeStyle = on ? acc : `rgb(${ink} / 0.38)`;
      ctx.beginPath();
      ctx.moveTo(px, axis);
      ctx.lineTo(px, axis + 4);
      ctx.stroke();
      const text = code(title);
      const w = ctx.measureText(text).width;
      if (on || px - w / 2 > last + 6) {
        ctx.fillStyle = on ? acc : tickLabel();
        ctx.fillText(text, Math.max(w / 2, Math.min(W - w / 2, px)), axis + 7);
        if (!on) last = px + w / 2;
      }
    });
    if (hot >= 0) {
      ctx.fillStyle = acc;
      ctx.fillRect(Math.round(x(hot)) - 1, b - 7, 2, 14);
    }
  };

  const quiet = () => `rgb(${inkRgb()} / ${W < 640 ? 0.038 : 0.058})`;
  const paint = () => {
    const ink = inkRgb();
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1;
    ctx.strokeStyle = hot >= 0 ? `rgb(${ink} / 0.022)` : quiet();
    const lit: number[] = [];
    for (const i of order) {
      if (hot >= 0 && (from(i) === hot || to(i) === hot)) lit.push(i);
      else arc(i);
    }
    ctx.lineWidth = 1.3;
    ctx.strokeStyle = accent();
    for (const i of lit) arc(i);
    frameLines();
  };

  const say = () => {
    if (hot < 0) {
      label.hidden = true;
      return;
    }
    const o = outs[hot];
    const i = ins[hot];
    label.textContent = `Page ${hot + 1} · ${g.parts[partOf(hot)][0]} · ${o} ${o === 1 ? "link" : "links"} out, ${i} in`;
    label.hidden = false;
    const half = label.offsetWidth / 2;
    label.style.left = `${Math.max(half, Math.min(W - half, x(hot)))}px`;
  };

  const set = (p: number) => {
    if (p === hot) return;
    if (running) finish();
    hot = p;
    say();
    if (!frame)
      frame = requestAnimationFrame(() => {
        frame = 0;
        paint();
      });
  };

  const finish = () => {
    if (running) cancelAnimationFrame(running);
    running = 0;
    paint();
  };
  const play = () => {
    ctx.clearRect(0, 0, W, H);
    frameLines();
    ctx.lineWidth = 1;
    ctx.strokeStyle = quiet();
    const start = performance.now();
    let done = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 1100);
      const upto = Math.round(n * (1 - (1 - t) ** 2));
      for (; done < upto; done++) arc(order[done]);
      if (t < 1) running = requestAnimationFrame(step);
      else finish();
    };
    running = requestAnimationFrame(step);
  };

  const pick = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    const p = Math.max(0, Math.min(g.pages - 1, Math.floor(((e.clientX - r.left - PAD) / (r.width - 2 * PAD)) * g.pages)));
    for (let d = 0; d <= 4; d++) for (const q of [p - d, p + d]) if (q >= 0 && q < g.pages && outs[q] + ins[q] > 0) return q;
    return p;
  };
  canvas.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse") set(pick(e));
  });
  canvas.addEventListener("pointerdown", (e) => set(pick(e)));
  canvas.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "mouse") set(-1);
  });
  window.addEventListener("portfolio:theme", () => {
    if (running) finish();
    else paint();
  });

  size();
  paint();
  new ResizeObserver(() => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w === W && h === H) return;
    size();
    if (running) finish();
    else paint();
    say();
  }).observe(canvas);
  later(
    fig,
    () => {
      ctx.clearRect(0, 0, W, H);
      frameLines();
    },
    play,
    "0px 0px -25% 0px",
  );
}
