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
  ground: ["surface", "surface-raised", "surface-sunken", "surface-hover", "line", "line-strong"],
  ink: ["ink", "ink-muted", "control-border"],
  brand: ["airmail", "airmail-text", "vermilion", "kraft", "cancel"],
  stamp: [
    "stamp-airmail",
    "stamp-vermilion",
    "stamp-kraft",
    "stamp-ink",
    "stamp-paper",
    "stamp-reply",
  ],
  status: ["ok", "ok-soft", "warn", "warn-soft", "fail", "fail-soft", "unknown", "danger"],
  floor: ["surface", "surface-sunken", "line", "ink", "ink-muted", "airmail"],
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
