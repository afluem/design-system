export const BOX = 32;

export const PAPER = { x: 2, y: 2, size: 28 };
export const HOLE = { r: 1.2, pitch: 4 };
export const FACE = { x: 5, y: 5, size: 22, rx: 0.6 };
export const EDGE = { x: 2.4, y: 2.4, size: 27.2, stroke: 0.4 };

const along = (from, to, pitch) => {
  const out = [];
  for (let p = from; p <= to + 1e-9; p += pitch) out.push(p);
  return out;
};

const edge = along(PAPER.x, PAPER.x + PAPER.size, HOLE.pitch);
const far = PAPER.x + PAPER.size;
export const HOLES = [
  ...edge.map((p) => ({ cx: p, cy: PAPER.y })),
  ...edge.map((p) => ({ cx: p, cy: far })),
  ...edge.slice(1, -1).map((p) => ({ cx: PAPER.x, cy: p })),
  ...edge.slice(1, -1).map((p) => ({ cx: far, cy: p })),
];

export const BAR = { height: 3, pitch: 4.4, first: 9.4, left: 7.5, right: 24.5, rx: 0.6 };

export const BARS = [
  { i: 0, side: "client", line: "EHLO", from: BAR.left, to: 16 },
  { i: 1, side: "server", line: "250", from: 12, to: BAR.right },
  { i: 2, side: "client", line: "MAIL FROM", from: BAR.left, to: 19 },
  { i: 3, side: "server", line: "250 OK", from: 17.5, to: BAR.right, reply: true },
].map((bar) => ({
  ...bar,
  reply: bar.reply === true,
  x: bar.from,
  y: BAR.first + bar.i * BAR.pitch - BAR.height / 2,
  width: bar.to - bar.from,
  height: BAR.height,
  rx: BAR.rx,
}));

const n = (v) => Number(v.toFixed(3));

export function rect(r) {
  return `<rect x="${n(r.x)}" y="${n(r.y)}" width="${n(r.width ?? r.size)}" height="${n(r.height ?? r.size)}" rx="${n(r.rx ?? 0)}"/>`;
}

export function hole(h) {
  return `<circle cx="${n(h.cx)}" cy="${n(h.cy)}" r="${HOLE.r}"/>`;
}
