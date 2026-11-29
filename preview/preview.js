const KEY = "eg-preview-theme";
const root = document.documentElement;
const buttons = [...document.querySelectorAll("[data-theme-choice]")];

function apply(choice) {
  if (choice === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", choice);
  for (const b of buttons) b.setAttribute("aria-pressed", String(b.dataset.themeChoice === choice));
  try {
    localStorage.setItem(KEY, choice);
  } catch {}
  requestAnimationFrame(paintSwatches);
}

for (const b of buttons) b.addEventListener("click", () => apply(b.dataset.themeChoice));

let saved = "system";
try {
  saved = localStorage.getItem(KEY) ?? "system";
} catch {}
apply(saved);

matchMedia("(prefers-color-scheme: dark)").addEventListener("change", paintSwatches);

const SVG = "http://www.w3.org/2000/svg";
let uid = 0;

function el(name, attrs, text) {
  const node = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function postmark(host) {
  const top = host.dataset.top ?? "EHLO GUILD";
  const bottom = host.dataset.bottom ?? "250 OK";
  const day = host.dataset.day ?? "28 NOV";
  const year = host.dataset.year ?? "2026";
  const wide = host.hasAttribute("data-wide");
  const id = `pm${uid++}`;
  const svg = el("svg", {
    class: `eg-postmark${wide ? " eg-postmark--wide" : ""}`,
    viewBox: `0 0 ${wide ? 220 : 112} 112`,
    "aria-hidden": "true",
  });
  const defs = el("defs", {});
  defs.append(
    el("path", { id: `${id}t`, d: "M 21 56 A 35 35 0 0 1 91 56" }),
    el("path", { id: `${id}b`, d: "M 12 56 A 44 44 0 0 0 100 56" }),
  );
  svg.append(defs);
  svg.append(
    el("circle", {
      cx: 56,
      cy: 56,
      r: 51,
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 3,
    }),
    el("circle", {
      cx: 56,
      cy: 56,
      r: 30,
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 1.5,
    }),
  );
  for (const [suffix, label] of [
    ["t", top],
    ["b", bottom],
  ]) {
    const text = el("text", { "font-size": 9.5 });
    const path = el(
      "textPath",
      { href: `#${id}${suffix}`, startOffset: "50%", "text-anchor": "middle" },
      label,
    );
    text.append(path);
    svg.append(text);
  }
  svg.append(
    el("text", { x: 56, y: 54, "text-anchor": "middle", "font-size": 11 }, day),
    el("text", { x: 56, y: 67, "text-anchor": "middle", "font-size": 9 }, year),
  );
  if (wide) {
    for (let i = 0; i < 5; i++) {
      const y = 28 + i * 14;
      let d = `M 112 ${y}`;
      for (let x = 112; x < 216; x += 13) d += ` q 6.5 -5 13 0`;
      svg.append(el("path", { d, fill: "none", stroke: "currentColor", "stroke-width": 2.2 }));
    }
  }
  host.replaceWith(svg);
}

for (const host of document.querySelectorAll("[data-postmark]")) postmark(host);

function hex(color) {
  const probe = document.createElement("canvas").getContext("2d");
  probe.fillStyle = color;
  return probe.fillStyle;
}

function paintSwatches() {
  for (const swatch of document.querySelectorAll("[data-token]")) {
    const name = swatch.dataset.token;
    const value = getComputedStyle(swatch).getPropertyValue(`--eg-color-${name}`).trim();
    const out = swatch.querySelector("i");
    if (out) out.textContent = value ? hex(value) : "missing";
  }
}

const SWATCHES = {
  ground: [
    "surface-sunken",
    "surface",
    "surface-raised",
    "surface-overlay",
    "surface-hover",
    "surface-active",
    "line",
    "line-strong",
  ],
  ink: ["ink", "ink-muted", "control-border"],
  brand: [
    "airmail",
    "airmail-hover",
    "airmail-press",
    "airmail-text",
    "airmail-soft",
    "airmail-line",
  ],
  stamp: [
    "stamp-airmail",
    "stamp-vermilion",
    "stamp-kraft",
    "stamp-ink",
    "stamp-paper",
    "stamp-reply",
    "stamp-edge",
  ],
  status: [
    "ok",
    "ok-soft",
    "ok-line",
    "ok-solid",
    "warn",
    "warn-soft",
    "warn-line",
    "warn-solid",
    "fail",
    "fail-soft",
    "fail-line",
    "fail-solid",
    "unknown",
    "danger",
  ],
  floor: ["surface-sunken", "surface", "line", "ink", "ink-muted", "airmail"],
};

for (const [group, names] of Object.entries(SWATCHES)) {
  for (const host of document.querySelectorAll(`[data-swatches="${group}"]`)) {
    for (const name of names) {
      const card = document.createElement("div");
      card.className = "pv-swatch";
      card.dataset.token = name;
      const chip = document.createElement("span");
      chip.style.background = `var(--eg-color-${name})`;
      const label = document.createElement("span");
      const b = document.createElement("b");
      b.textContent = name;
      label.append(b, document.createElement("i"));
      card.append(chip, label);
      host.append(card);
    }
  }
}
paintSwatches();

const STATES = [
  ["Default", ""],
  ["Hover", "hover"],
  ["Pressed", "active"],
  ["Focus", "focus"],
  ["Disabled", "disabled"],
  ["Loading", "loading"],
];
const VARIANTS = [
  ["secondary", "", "Export"],
  ["primary", "eg-button--primary", "Send"],
  ["ghost", "eg-button--ghost", "Cancel"],
  ["danger", "eg-button--danger", "Remove"],
];
for (const host of document.querySelectorAll("[data-button-matrix]")) {
  const cell = (text) => {
    const span = document.createElement("span");
    span.className = "pv-matrix-label";
    span.textContent = text;
    return span;
  };
  host.append(cell(""), ...STATES.map(([name]) => cell(name)));
  for (const [name, cls, label] of VARIANTS) {
    host.append(cell(name));
    for (const [, state] of STATES) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `eg-button ${cls}`.trim();
      b.textContent = label;
      if (state === "disabled") b.disabled = true;
      else if (state === "loading") {
        b.setAttribute("aria-busy", "true");
        const spin = document.createElement("span");
        spin.className = "eg-spinner";
        b.prepend(spin);
      } else if (state) b.dataset.state = state;
      host.append(b);
    }
  }
}

function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

for (const svg of document.querySelectorAll("svg[data-spark]")) {
  const [base, jitter, seed] = svg.dataset.spark.split(",").map(Number);
  const r = seeded(seed * 7919);
  const vals = Array.from(
    { length: 16 },
    (_, i) => base + Math.sin(i / 2.2) * jitter + r() * jitter,
  );
  const w = 84;
  const h = 24;
  const max = Math.max(...vals);
  const min = Math.min(...vals);
  const pts = vals.map((v, i) => [
    (i / (vals.length - 1)) * w,
    h - 2 - ((v - min) / (max - min || 1)) * (h - 4),
  ]);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const [lx, ly] = pts[pts.length - 1];
  const color = `var(${svg.dataset.color})`;
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.innerHTML = `<path d="${d} L ${w} ${h} L 0 ${h} Z" fill="${color}" opacity="0.12"/><path d="${d}" fill="none" stroke="${color}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="${lx}" cy="${ly}" r="2.2" fill="${color}"/>`;
}

for (const svg of document.querySelectorAll("svg[data-chart]")) {
  const r = seeded(42);
  const W = 720;
  const H = 180;
  const left = 34;
  const bottom = 20;
  const top = 6;
  const n = 24;
  const max = 1200;
  const ih = H - bottom - top;
  const bw = (W - left) / n;
  const cols = ["--eg-color-ok-solid", "--eg-color-warn-solid", "--eg-color-fail-solid"];
  const mono =
    'font-family="IBM Plex Mono, monospace" font-size="10.5" fill="var(--eg-color-ink-muted)"';
  let g = "";
  for (const v of [0, 400, 800, 1200]) {
    const y = top + ih - (v / max) * ih;
    g += `<line x1="${left}" x2="${W}" y1="${y}" y2="${y}" stroke="var(--eg-color-line)" ${v ? 'stroke-dasharray="2 4"' : ""}/><text x="${left - 8}" y="${y + 4}" text-anchor="end" ${mono}>${v}</text>`;
  }
  for (let i = 0; i < n; i++) {
    const base = 520 + 380 * Math.sin(((i - 6) / 24) * Math.PI * 2 - 0.4) + r() * 140;
    const deferred = Math.round(base * (0.008 + r() * 0.02));
    const returned = Math.round(base * (0.003 + r() * 0.008));
    const stack = [Math.round(base - deferred - returned), deferred, returned];
    const x = left + i * bw + bw * 0.18;
    const w = bw * 0.64;
    let acc = 0;
    stack.forEach((v, k) => {
      const h = (v / max) * ih;
      const y = top + ih - acc - h;
      acc += h;
      g += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(h, 0.5).toFixed(1)}" fill="var(${cols[k]})"/>`;
    });
    if (i % 4 === 0) {
      g += `<text x="${(x + w / 2).toFixed(1)}" y="${H - 4}" text-anchor="middle" ${mono}>${String(i).padStart(2, "0")}:00</text>`;
    }
  }
  svg.innerHTML = g;
}

const story = new URLSearchParams(location.search).get("story");
if (story) {
  for (const section of document.querySelectorAll(".pv-section")) {
    section.hidden = section.id !== story;
  }
}

document.addEventListener("click", (event) => {
  const button = event.target.closest?.("button[data-copy]");
  if (!button || !navigator.clipboard) return;
  navigator.clipboard.writeText(button.dataset.copy).then(() => {
    button.textContent = "Copied";
    button.toggleAttribute("data-copied", true);
    clearTimeout(button.egReset);
    button.egReset = setTimeout(() => {
      button.textContent = "Copy";
      button.toggleAttribute("data-copied", false);
    }, 1500);
  });
});
