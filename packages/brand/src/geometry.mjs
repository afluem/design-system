export const BOX = 32;

export const PAPER = { x: 2, y: 2, size: 28, rx: 3.5 };
export const EDGE = { stroke: 0.6 };
export const FACE = { x: 5, y: 5, size: 22, rx: 1.8 };

export const BAR = { height: 4.2, pitch: 6.4, first: 9.6, left: 8, right: 24, rx: 2.1 };

export const BARS = [
  { i: 0, side: "client", line: "EHLO", from: BAR.left, to: 17.5 },
  { i: 1, side: "server", line: "250-", from: 12.5, to: BAR.right },
  { i: 2, side: "server", line: "250 OK", from: 15.5, to: BAR.right, reply: true },
].map((bar) => ({
  ...bar,
  reply: bar.reply === true,
  x: bar.from,
  y: BAR.first + bar.i * BAR.pitch - BAR.height / 2,
  width: bar.to - bar.from,
  height: BAR.height,
  rx: BAR.rx,
}));

export const AVATAR = { scale: 1.2 };

const n = (v) => Number(v.toFixed(3));

export function rect(r) {
  return `<rect x="${n(r.x)}" y="${n(r.y)}" width="${n(r.width ?? r.size)}" height="${n(r.height ?? r.size)}" rx="${n(r.rx ?? 0)}"/>`;
}
