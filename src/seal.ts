// Beacon's proof: a live status page and its sealed history, read through this site's worker (/beacon/*), checked here
// with SHA-256 by the same rules Beacon uses, then changed by one word and checked again. Loaded only when it's near.

type Entry = { v?: number; seq: number; at: string; kind: string; body: Record<string, unknown>; public?: Record<string, unknown>; private_hash?: string; prev_hash: string; hash: string };
type Summary = { components: { name: string; status: string; days: { day: string; uptime: number | string }[] }[] };

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** JSON with keys in a fixed order: the same content always hashes the same (as Beacon's seal.ts). */
function canonical(v: unknown): string {
  if (v === null || typeof v !== "object") return JSON.stringify(v);
  if (Array.isArray(v)) return `[${v.map(canonical).join(",")}]`;
  return `{${Object.keys(v as object).sort().map((k) => `${JSON.stringify(k)}:${canonical((v as Record<string, unknown>)[k])}`).join(",")}}`;
}
async function sha(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
/** What an entry's own hash covers: its public part and the commitment to its private part (version 2), or its body (version 1). */
const covered = (e: Entry) =>
  e.v === 2 ? `${e.prev_hash}\n${e.seq}\n${e.at}\n${e.kind}\nv2\n${canonical(e.public ?? {})}\n${e.private_hash}` : `${e.prev_hash}\n${e.seq}\n${e.at}\n${e.kind}\n${canonical(e.body)}`;

const fields = (e: Entry) => ((e.v === 2 ? e.public : e.body) ?? {}) as Record<string, unknown>;
function words(e: Entry) {
  const b = fields(e);
  switch (e.kind) {
    case "page.created": return "The status page opened";
    case "incident.opened": return "Monitoring detected a problem";
    case "incident.escalated": return "The engineer on call was paged";
    case "incident.acknowledged": return "An engineer took it";
    case "status.published": return `“${b.body}”`;
    case "incident.resolved": return `Resolved after ${b.minutes} min`;
    default: return "A recorded event";
  }
}
/** The sentence with only the changed word marked: the old one struck through, the new one beside it. */
function changedWords(before: string, after: string) {
  const a = before.split(" "), b = after.split(" ");
  if (a.length !== b.length) return `<del>${esc(before)}</del> <ins>${esc(after)}</ins>`;
  return a.map((w, i) => (w === b[i] ? esc(w) : `<del>${esc(w)}</del> <ins>${esc(b[i])}</ins>`)).join(" ");
}
const when = (t: string) => new Date(t).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const iso = (d: Date) => d.toISOString().slice(0, 10);

export function mount(box: HTMLElement, still: boolean) {
  const $ = <T extends Element = HTMLElement>(s: string) => box.querySelector<T>(s)!;
  const said = $("[data-seal-said]"), list = $("[data-seal-list]"), parts = $("[data-seal-parts]"), banner = $("[data-seal-banner]");
  const verifyBtn = $<HTMLButtonElement>("[data-seal-verify]"), tamperBtn = $<HTMLButtonElement>("[data-seal-tamper]"), reset = $<HTMLButtonElement>("[data-seal-reset]");
  const total = $("[data-seal-total]"), checked = $("[data-seal-checked]"), changed = $("[data-seal-changed]");
  let original: Entry[] = [];
  let entries: Entry[] = [];
  let edited = -1;

  const render = () => {
    list.innerHTML = entries
      .map((e, i) => `<li><span aria-hidden="true"></span><time datetime="${esc(e.at)}">${esc(when(e.at))}</time><span>${i === edited ? changedWords(words(original[i]), words(e)) : esc(words(e))}</span></li>`)
      .join("");
  };

  async function verify() {
    verifyBtn.disabled = tamperBtn.disabled = true;
    const rows = [...list.children];
    rows.forEach((li) => li.removeAttribute("data-state"));
    checked.textContent = "0";
    changed.textContent = "–";
    changed.removeAttribute("data-bad");
    said.textContent = "Checking each entry…";
    let prev = "0".repeat(64);
    let bad = -1;
    for (let i = 0; i < entries.length; i++) {
      const e = entries[i];
      const ok = e.seq === i + 1 && e.prev_hash === prev && (await sha(covered(e))) === e.hash;
      rows[i]?.setAttribute("data-state", ok ? "ok" : "bad");
      if (!ok) { bad = i; break; }
      checked.textContent = String(i + 1);
      prev = e.hash;
      if (!still) await new Promise((r) => setTimeout(r, 110));
    }
    if (bad < 0) {
      said.textContent = `All ${entries.length} entries match. Nothing was changed after it was written.`;
      changed.textContent = "0";
    } else {
      said.textContent = `Entry ${bad + 1} doesn't match. Someone changed this history after it was written.`;
      changed.textContent = "1";
      changed.setAttribute("data-bad", "true");
    }
    verifyBtn.disabled = false;
    tamperBtn.disabled = edited >= 0;
  }

  function tamper() {
    let at = 0;
    for (let i = entries.length - 1; i >= 0; i--) if (entries[i].kind === "status.published") { at = i; break; }
    const e: Entry = structuredClone(entries[at]);
    const target = fields(e);
    const key = target.body !== undefined ? "body" : "title";
    const before = String(target[key] ?? "");
    // the change a company might wish it could make: soften what it told its customers
    let after = before.replace(/can't/, "can");
    if (after === before) after = before.replace(/^\S+/, "Nothing");
    target[key] = after;
    entries[at] = e;
    edited = at;
    render();
    reset.hidden = false;
    said.textContent = `One word changed in entry ${at + 1}. Checking again…`;
    void verify();
  }

  reset.addEventListener("click", () => {
    entries = structuredClone(original);
    edited = -1;
    render();
    reset.hidden = true;
    checked.textContent = "0";
    changed.textContent = "–";
    changed.removeAttribute("data-bad");
    tamperBtn.disabled = false;
    said.textContent = "Back exactly as it was written. Check it again.";
  });
  verifyBtn.addEventListener("click", () => void verify());
  tamperBtn.addEventListener("click", tamper);

  said.textContent = "Reading the live page…";
  const json = (path: string) => fetch(path).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))));
  Promise.all([json("/beacon/summary") as Promise<Summary>, json("/beacon/seal") as Promise<{ entries: Entry[] }>]).then(
    ([sum, seal]) => {
      const down = sum.components.filter((c) => c.status === "down");
      banner.dataset.ok = String(!down.length);
      banner.textContent = down.length ? `${down.map((c) => c.name).join(", ")} ${down.length > 1 ? "are" : "is"} down right now` : "Everything is working";
      const today = new Date();
      parts.innerHTML = sum.components
        .map((c) => {
          const by = new Map(c.days.map((d) => [String(d.day).slice(0, 10), Number(d.uptime)]));
          const bars = Array.from({ length: 30 }, (_, i) => {
            const u = by.get(iso(new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - (29 - i)))));
            return `<i data-d="${u === undefined ? "none" : u < 95 ? "down" : u < 99.9 ? "warn" : "up"}"></i>`;
          }).join("");
          const seen = c.days.map((d) => Number(d.uptime));
          const avg = seen.length ? `${(seen.reduce((a, b) => a + b, 0) / seen.length).toFixed(2)}% up` : "no checks yet";
          return `<div class="seal-part"><p><span>${esc(c.name)}</span><span>${avg}</span></p><div class="seal-bars" aria-hidden="true">${bars}</div></div>`;
        })
        .join("");
      original = seal.entries;
      entries = structuredClone(original);
      total.textContent = String(entries.length);
      render();
      said.textContent = `Live: ${entries.length} sealed entries. Your turn.`;
      verifyBtn.disabled = tamperBtn.disabled = !entries.length;
    },
    () => {
      banner.textContent = "Not reachable just now";
      said.textContent = "Beacon couldn't be reached just now. The page itself is one click away.";
    },
  );
}
