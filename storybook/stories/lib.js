const PATHS = {
  activity:
    '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
  ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  fail: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  globe:
    '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  inbox:
    '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
  layers:
    '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  ok: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  refresh:
    '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  send: '<path d="M14.54 21.69a.5.5 0 0 0 .94-.03l6.5-19a.5.5 0 0 0-.64-.64l-19 6.5a.5.5 0 0 0-.03.94l7.93 3.18a2 2 0 0 1 1.11 1.11z"/><path d="m21.85 2.15-10.94 10.94"/>',
  server:
    '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01"/><path d="M6 18h.01"/>',
  sliders:
    '<path d="M21 4h-7"/><path d="M10 4H3"/><path d="M21 12h-9"/><path d="M8 12H3"/><path d="M21 20h-5"/><path d="M12 20H3"/><path d="M14 2v4"/><path d="M8 10v4"/><path d="M16 18v4"/>',
  trash:
    '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  unknown: '<circle cx="12" cy="12" r="10" stroke-dasharray="3.2 3.2"/>',
  up: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  updown: '<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',
  warn: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
};

let uid = 0;

const esc = (value) =>
  String(value).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );

export const icon = (name) =>
  `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[name]}</svg>`;

export const STATUS = {
  ok: { icon: "ok", word: "Delivered", list: "Ok", reply: "250" },
  warn: { icon: "warn", word: "Deferred", list: "Warn", reply: "451" },
  fail: { icon: "fail", word: "Returned", list: "Fail", reply: "550" },
  unknown: { icon: "unknown", word: "Unsorted", list: "Unknown", reply: "" },
  info: { icon: "clock", word: "Queued", list: "Pending", reply: "" },
};

export const status = (kind, word) => {
  const s = STATUS[kind];
  const cls = kind === "unknown" ? "af-status" : `af-status af-status--${kind}`;
  return `<span class="${cls}">${icon(s.icon)}${esc(word ?? s.list)}</span>`;
};

export const stamp = ({ port, name, caption = "Port", face = "airmail", size = "md" }) => {
  const cls = [
    "af-stamp",
    face === "airmail" ? "" : `af-stamp--${face}`,
    size === "lg" ? "af-stamp--lg" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `<span class="${cls}"><span class="af-stamp-cols"><span class="af-stamp-sheet"><span class="af-stamp-face"><span class="af-stamp-issuer">Afluem</span><span class="af-stamp-value">${esc(port)}</span><span class="af-stamp-caption">${esc(caption)}</span><span class="af-stamp-bars" aria-hidden="true"><span></span><span></span><span></span></span><span class="af-stamp-name">${esc(name)}</span></span></span></span></span>`;
};

export const postmark = ({ top = "AFLUEM", bottom = "250 OK", day, year, wide = false }) => {
  const id = `pm-${uid++}`;
  const waves = wide
    ? [0, 1, 2, 3, 4]
        .map(
          (i) =>
            `<path d="M 112 ${28 + i * 14}${" q 6.5 -5 13 0".repeat(8)}" fill="none" stroke="currentColor" stroke-width="2.2"/>`,
        )
        .join("")
    : "";
  return `<svg class="af-postmark${wide ? " af-postmark--wide" : ""}" viewBox="0 0 ${wide ? 220 : 112} 112" role="img" aria-label="Postmark: ${esc(top)}, ${esc(day)} ${esc(year)}, ${esc(bottom)}"><defs><path id="${id}t" d="M 21 56 A 35 35 0 0 1 91 56"/><path id="${id}b" d="M 12 56 A 44 44 0 0 0 100 56"/></defs><circle cx="56" cy="56" r="51" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="56" cy="56" r="30" fill="none" stroke="currentColor" stroke-width="1.5"/><text font-size="9.5"><textPath href="#${id}t" startOffset="50%" text-anchor="middle">${esc(top)}</textPath></text><text font-size="9.5"><textPath href="#${id}b" startOffset="50%" text-anchor="middle">${esc(bottom)}</textPath></text><text x="56" y="54" text-anchor="middle" font-size="11">${esc(day)}</text><text x="56" y="67" text-anchor="middle" font-size="9">${esc(year)}</text>${waves}</svg>`;
};

export const icons = (html) =>
  html.replace(/\{\{< lucide "([a-z]+)" >\}\}/g, (_, name) => icon(name));

export const MARK = new URL("../../packages/brand/assets/mark.svg", import.meta.url).href;
