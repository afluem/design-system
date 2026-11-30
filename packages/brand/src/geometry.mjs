export const BOX = 32;

export const PAPER = { x: 2, y: 2, size: 28, rx: 3.5 };
export const EDGE = { stroke: 0.6 };
export const FACE = { x: 5, y: 5, size: 22, rx: 1.8 };

export const CIRCLE = {
  cx: 16,
  cy: 16,
  r: 7,
  start: -115,
  sweep: 322,
  waver: 0.17,
  scale: 0.68,
  wobble: 0.05,
  samples: 140,
  grain: [
    [0.924, 0.947, 1],
    [2.502, 0.455, 0.5],
    [3.408, 2.297, 0.333],
  ],
};

export const AVATAR = { scale: 1.2 };
export const GLYPH = { x: 7, y: 7, size: 18 };

const n = (v) => Number(v.toFixed(2));

function center(u) {
  const { cx, cy, r, start, sweep, waver } = CIRCLE;
  const a = ((start + sweep * u) * Math.PI) / 180;
  const radius = r + waver * Math.sin(9 * u);
  return [cx + radius * Math.cos(a), cy + radius * Math.sin(a)];
}

function width(u) {
  const land = Math.sin((Math.min(1, u / 0.22) * Math.PI) / 2) ** 0.8;
  const press = Math.min(1, (1 - u) / 0.5) ** 0.8;
  const dry = Math.max(0, (u - 0.5) / 0.5) ** 1.2;
  return CIRCLE.scale * (1.7 + 1.9 * land * press - 1.6 * dry);
}

function circle() {
  const { samples, wobble, grain } = CIRCLE;
  const left = [];
  const right = [];
  for (let i = 0; i <= samples; i++) {
    const u = i / samples;
    const [x, y] = center(u);
    const [x1, y1] = center(Math.max(u - 1e-3, 0));
    const [x2, y2] = center(Math.min(u + 1e-3, 1));
    const d = Math.hypot(x2 - x1, y2 - y1);
    const nx = -(y2 - y1) / d;
    const ny = (x2 - x1) / d;
    const noise = grain.reduce((sum, [f, p, a]) => sum + a * Math.sin(f * u * 6.28 + p), 0) / 1.83;
    const w = (width(u) * (1 + wobble * noise)) / 2;
    left.push([x + nx * w, y + ny * w]);
    right.push([x - nx * w, y - ny * w]);
  }
  const [x0, y0] = center(0);
  const a0 = Math.atan2(left[0][1] - y0, left[0][0] - x0);
  const r0 = Math.hypot(left[0][0] - x0, left[0][1] - y0);
  const cap = Array.from({ length: 15 }, (_, k) => {
    const a = a0 + Math.PI - ((k + 1) / 16) * Math.PI;
    return [x0 + r0 * Math.cos(a), y0 + r0 * Math.sin(a)];
  });
  const points = [...left, ...right.reverse(), ...cap];
  return `M${points.map(([px, py]) => `${n(px)} ${n(py)}`).join("L")}Z`;
}

export const STROKE = circle();

function trace() {
  const { samples } = CIRCLE;
  const points = Array.from({ length: samples + 1 }, (_, i) => center(i / samples));
  return `M${points.map(([px, py]) => `${n(px)} ${n(py)}`).join("L")}`;
}

export const TRACE = trace();

export function rect(r) {
  return `<rect x="${n(r.x)}" y="${n(r.y)}" width="${n(r.width ?? r.size)}" height="${n(r.height ?? r.size)}" rx="${n(r.rx ?? 0)}"/>`;
}
