const PATHS = {
  chevronup: '<path d="m18 15-6-6-6 6"/>',
  cloudoff:
    '<path d="m2 2 20 20"/><path d="M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193"/><path d="M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07"/>',
  eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  command: '<path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"/>',
  home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  keyboard:
    '<path d="M10 8h.01"/><path d="M12 12h.01"/><path d="M14 8h.01"/><path d="M16 12h.01"/><path d="M18 8h.01"/><path d="M6 8h.01"/><path d="M7 16h10"/><path d="M8 12h.01"/><rect width="20" height="16" x="2" y="4" rx="2"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  logout:
    '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
  more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  pause:
    '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
  review:
    '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
  settings:
    '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  upload:
    '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  attach:
    '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 13h2"/><path d="M14 13h2"/><path d="M8 17h2"/><path d="M14 17h2"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  route:
    '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  arrowup: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  users:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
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

export const icons = (html) =>
  html.replace(/\{\{< lucide "([a-z]+)" >\}\}/g, (_, name) => icon(name));

export const MARK = new URL("../../packages/brand/assets/mark.svg", import.meta.url).href;

export const agent = (size = "md") =>
  `<span class="af-avatar af-avatar--agent${size === "lg" ? " af-avatar--lg" : ""}" title="Agent"><svg viewBox="0 0 12 12" width="${size === "lg" ? 14 : 11}" height="${size === "lg" ? 14 : 11}" fill="currentColor" aria-hidden="true"><rect x="1" y="1.6" width="6" height="2.2" rx="1.1"/><rect x="3.4" y="4.9" width="7.6" height="2.2" rx="1.1"/><rect x="5.4" y="8.2" width="5.6" height="2.2" rx="1.1"/></svg></span>`;

export const person = (initials, size = "md") =>
  `<span class="af-avatar af-avatar--person${size === "lg" ? " af-avatar--lg" : ""}">${esc(initials)}</span>`;

export const VIEWS = {
  Journeys: [
    ["Home", "home", "H"],
    ["Review", "review", "R", "3"],
    null,
    ["Agent", "chat", "A"],
    ["Journeys", "route", "J"],
    ["Templates", "mail", "T"],
    ["Contacts", "users", "C"],
  ],
  Infrastructure: [
    ["Overview", "activity", "O"],
    ["Messages", "inbox", "M"],
    ["Queues", "layers", "Q", "214"],
    null,
    ["Domains", "globe", "D"],
    ["IPs and pools", "server", "I"],
    ["Suppressions", "ban", "U"],
    ["Webhooks", "zap", "W"],
  ],
};

export const kbd = (...keys) => keys.map((k) => `<span class="af-kbd">${k}</span>`).join("then");

export const viewSwitch = (view, open = false) =>
  `<button type="button" class="af-view-switch" aria-haspopup="menu" aria-expanded="${open}"><span class="af-initials" aria-hidden="true">AC</span><span><b>Acme</b><small>${view}</small></span>${icon("updown")}</button>`;

export const viewNav = (view, current) =>
  `<nav class="af-nav" aria-label="${view}">${VIEWS[view]
    .map((item) =>
      item
        ? `<a href="#top"${item[0] === current ? ' aria-current="page"' : ""} aria-keyshortcuts="g ${item[2].toLowerCase()}">${icon(item[1])}${item[0]}${item[3] ? `<span class="af-count">${item[3]}</span>` : ""}</a>`
        : "<hr>",
    )
    .join("")}</nav>`;

const HEALTH = `<div class="af-health" style="margin-top: auto"><header>mail.example.com<span>v0.4.0</span></header><ul><li><span class="af-dot af-dot--ok">SMTP :25</span><span>listening</span></li><li><span class="af-dot af-dot--ok">Submission :587</span><span>listening</span></li><li><span class="af-dot af-dot--warn">Queue</span><span>214 / 3m</span></li><li><span class="af-dot af-dot--ok">Disk</span><span>38% used</span></li></ul><span class="af-health-update">${icon("up")}v0.5.0 available</span></div>`;

export const viewShell = (view, current, content) =>
  `<div class="af-shell" data-density="${view === "Infrastructure" ? "dense" : "comfortable"}"><aside class="af-sidebar">${viewSwitch(view)}${viewNav(view, current)}${view === "Infrastructure" ? HEALTH : ""}</aside><div class="af-content" style="position: relative">${content}</div></div>`;

const SETTINGS = [
  [
    "Workspace",
    [
      ["General", "settings"],
      ["Members", "users"],
      ["Consent sources", "ok"],
    ],
  ],
  [
    "Infrastructure",
    [
      ["Instance", "server"],
      ["Sending limits", "activity"],
    ],
  ],
  [
    "Developers",
    [
      ["API keys", "key"],
      ["SMTP credentials", "mail"],
    ],
  ],
];

export const settingsShell = (current, content) =>
  `<div class="af-shell" data-density="comfortable"><aside class="af-sidebar"><nav class="af-nav" aria-label="Settings"><a href="#top">${icon("left")}Back to app</a>${SETTINGS.map(([group, items]) => `<small>${group}</small>${items.map(([name, ic]) => `<a href="#top"${name === current ? ' aria-current="page"' : ""}>${icon(ic)}${name}</a>`).join("")}`).join("")}</nav></aside><div class="af-content" style="position: relative">${content}</div></div>`;
