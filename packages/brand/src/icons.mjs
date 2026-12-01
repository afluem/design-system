export const ICON_BOX = "1 1 22 22";

export const INTERFACE = { start: 1.8, swell: 0.85, dry: 1.15, from: 0.4 };
export const DISPLAY = { start: 1.75, swell: 0.95, dry: 1.6, from: 0.35 };
export const BRUSH = { step: 0.2, soften: 3, land: 0.14, wobble: 0.04, mask: 3.6 };
export const ALERT = { start: 1.9, swell: 0.95, dry: 1.35, from: 0.38, seed: 30 };
export const RING = {
  height: 34,
  cap: 30,
  run: 40,
  inset: 3,
  from: -160,
  to: 185,
  drift: 2.2,
  bow: 0.4,
  waver: 0.03,
  seed: 5,
  soften: 2,
  tolerance: 0.1,
  profile: { start: 1.5, swell: 1.3, dry: 2.2, from: 0.45 },
};

const RAD = Math.PI / 180;
const n = (v) => Number(v.toFixed(2));

function arc(cx, cy, r, from, to) {
  const count = Math.max(2, Math.ceil(Math.abs(to - from) / 3));
  return Array.from({ length: count + 1 }, (_, i) => {
    const a = (from + ((to - from) * i) / count) * RAD;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
}

function curve(p0, p1, p2, p3) {
  return Array.from({ length: 31 }, (_, i) => {
    const s = i / 30;
    const u = 1 - s;
    return [0, 1].map(
      (k) => u * u * u * p0[k] + 3 * u * u * s * p1[k] + 3 * u * s * s * p2[k] + s * s * s * p3[k],
    );
  });
}

const line = (...parts) => parts.flatMap((part) => (Array.isArray(part[0]) ? part : [part]));

const cog = Array.from({ length: 162 }, (_, i) => {
  const a = (-115 + i * 2) * RAD;
  const r = 7.1 + 1.15 * Math.cos(8 * a);
  return [12 + r * Math.cos(a), 12 + r * Math.sin(a)];
});

export const TRACES = {
  house: {
    line: line([5, 10.6], [5, 19.5], [19, 19.5], [19, 10.6], [12, 4.4], [7.3, 8.6]),
    dot: [12, 15.2, 1.8],
  },
  rubberStamp: {
    line: line(
      arc(12, 6.6, 3.1, 90, 450),
      [12, 13.3],
      [18.8, 13.3],
      [18.8, 18.6],
      [5.2, 18.6],
      [5.2, 13.3],
      [8.8, 13.3],
    ),
  },
  bubble: {
    line: line(
      [8.4, 4.5],
      [19.5, 4.5],
      [19.5, 15.5],
      [11.8, 15.5],
      [7.2, 20.2],
      [7.2, 15.5],
      [4.5, 15.5],
      [4.5, 8.4],
    ),
    dot: [12, 10, 1.8],
  },
  loop: {
    line: line(
      curve([2.6, 19], [9, 19.6], [14.4, 16.6], [14.4, 11.8]),
      arc(11.6, 11.8, 2.8, 0, -270),
      curve([11.6, 14.6], [16.2, 14.6], [19.6, 10.4], [21.2, 4.6]),
    ),
  },
  page: {
    line: line([11, 3.5], [19, 3.5], [19, 20.5], [5, 20.5], [5, 9.5], [9.2, 5.3]),
  },
  people: {
    line: line(
      curve([3.4, 20.3], [3.4, 15.8], [6, 13.2], [9.06, 11.57]),
      arc(10.8, 8.3, 3.7, 118, 422),
      curve([12.54, 11.57], [15.6, 13.2], [18.2, 15.8], [18.2, 20.3]),
    ),
    dot: [20.3, 7.2, 1.8],
  },
  sparkline: {
    line: line([3, 17.6], [8, 12], [12.4, 15.2], [17.4, 7.6]),
    dot: [20, 4.4, 1.9],
  },
  envelope: {
    line: line([3.5, 6.5], [12, 13.2], [20.5, 6.5], [20.5, 18.2], [3.5, 18.2], [3.5, 10.8]),
  },
  queue: {
    line: line(
      [5, 5],
      [16.9, 5],
      arc(16.9, 7.3, 2.3, -90, 90),
      [7.1, 9.6],
      arc(7.1, 11.9, 2.3, 270, 90),
      [16.9, 14.2],
      arc(16.9, 16.5, 2.3, -90, 90),
      [9.2, 18.8],
    ),
    dot: [5.2, 18.8, 1.7],
  },
  at: {
    line: line(
      arc(12, 12, 3.3, 40, 360),
      [15.3, 13.2],
      curve([15.3, 13.2], [15.3, 15.8], [18.7, 17.55], [19.61, 15.55]),
      arc(12, 12, 8.4, 25, -282),
    ),
  },
  pin: {
    line: line(arc(12, 9.6, 5.6, -125, 35), [12, 21], arc(12, 9.6, 5.6, 145, 198)),
    dot: [12, 9.6, 1.9],
  },
  ban: {
    line: line([6.13, 6.13], [17.87, 17.87], arc(12, 12, 8.3, 45, 378)),
  },
  hook: {
    line: line(
      arc(8, 5.2, 1.9, 90, 450),
      [8, 13.4],
      arc(13, 13.4, 5, 180, 0),
      [18, 8.6],
      [14.4, 12.2],
    ),
  },
  cog: {
    line: cog,
    dot: [12, 12, 2],
  },
  signature: {
    line: line(
      curve([3, 15], [5.5, 15], [9.5, 4.5], [7.2, 4.5]),
      curve([7.2, 4.5], [5.2, 4.5], [5.5, 12.5], [9, 15]),
      curve([9, 15], [11.5, 16.8], [14.5, 8], [12.6, 8]),
      curve([12.6, 8], [11, 8], [11.2, 13.5], [14.5, 15]),
      curve([14.5, 15], [16.5, 15.9], [18, 13], [20.5, 12]),
      curve([20.5, 12], [22.8, 11.2], [22.5, 19.6], [17, 19.6]),
      [5, 19.6],
    ),
  },
  flag: {
    line: line(
      [5.5, 21],
      [5.5, 4.6],
      curve([5.5, 4.6], [9.5, 2.6], [13.5, 6.6], [19, 4.6]),
      [19, 12.6],
      curve([19, 12.6], [14.5, 14.6], [11.5, 10.8], [8.6, 12.2]),
    ),
  },
  gauge: {
    line: line([15, 12.4], [12, 17.6], [3.8, 17.6], arc(12, 17.6, 8.2, 180, 360)),
  },
  key: {
    line: line(arc(7.8, 16.2, 4.2, -45, 315), [18.8, 5.2], [21, 7.4]),
  },
  lock: {
    line: line(
      [16, 11.2],
      [16, 7.8],
      arc(12, 7.8, 4, 0, -180),
      [8, 11.2],
      [5, 11.2],
      [5, 20.5],
      [19, 20.5],
      [19, 11.2],
      [11.6, 11.2],
    ),
    dot: [12, 15.8, 1.8],
  },
  receipt: {
    line: line(
      [8.5, 3.5],
      [18.5, 3.5],
      [18.5, 20.4],
      [16.33, 18.1],
      [14.17, 20.4],
      [12, 18.1],
      [9.83, 20.4],
      [7.67, 18.1],
      [5.5, 20.4],
      [5.5, 7.2],
    ),
    soften: 1,
  },
  search: {
    line: line([20.4, 20.4], [15.24, 15.24], arc(10.5, 10.5, 6.7, 45, -292)),
  },
  bars: {
    line: line(
      [4, 17],
      [4, 13.8],
      [8.8, 13.8],
      [8.8, 9.2],
      [13.6, 9.2],
      [13.6, 4.6],
      [18.8, 4.6],
      [18.8, 19.8],
      [7.4, 19.8],
    ),
  },
};

function resample(points, step) {
  const out = [points[0]];
  let carry = 0;
  for (let i = 1; i < points.length; i++) {
    const [ax, ay] = points[i - 1];
    const [bx, by] = points[i];
    const d = Math.hypot(bx - ax, by - ay);
    if (d === 0) continue;
    let t = step - carry;
    while (t <= d) {
      out.push([ax + ((bx - ax) * t) / d, ay + ((by - ay) * t) / d]);
      t += step;
    }
    carry = d - (t - step);
  }
  const last = points.at(-1);
  const tail = out.at(-1);
  if (Math.hypot(last[0] - tail[0], last[1] - tail[1]) > step * 0.3) out.push(last);
  else out[out.length - 1] = last;
  return out;
}

function soften(points, reach) {
  let current = points;
  for (let pass = 0; pass < 2; pass++) {
    const source = current;
    current = source.map((point, i) => {
      const k = Math.min(reach, i, source.length - 1 - i);
      if (k === 0) return point;
      const near = source.slice(i - k, i + k + 1);
      return [0, 1].map((axis) => near.reduce((sum, p) => sum + p[axis], 0) / near.length);
    });
  }
  return current;
}

function crossing(a, b, c, d) {
  const rx = b[0] - a[0];
  const ry = b[1] - a[1];
  const sx = d[0] - c[0];
  const sy = d[1] - c[1];
  const den = rx * sy - ry * sx;
  if (Math.abs(den) < 1e-9) return null;
  const t = ((c[0] - a[0]) * sy - (c[1] - a[1]) * sx) / den;
  const u = ((c[0] - a[0]) * ry - (c[1] - a[1]) * rx) / den;
  if (t < 0 || t > 1 || u < 0 || u > 1) return null;
  return [a[0] + t * rx, a[1] + t * ry];
}

function unfold(side) {
  const out = [];
  let i = 0;
  while (i < side.length - 1) {
    out.push(side[i]);
    let next = i + 1;
    for (let j = Math.min(side.length - 2, i + 45); j > i + 1; j--) {
      const point = crossing(side[i], side[i + 1], side[j], side[j + 1]);
      if (point) {
        out.push(point);
        next = j + 1;
        break;
      }
    }
    i = next;
  }
  out.push(side.at(-1));
  return out;
}

function thin(points, tolerance) {
  if (points.length < 3) return points;
  const first = points[0];
  const last = points.at(-1);
  const dx = last[0] - first[0];
  const dy = last[1] - first[1];
  const length = Math.hypot(dx, dy) || 1;
  let far = 0;
  let index = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const d = Math.abs((points[i][0] - first[0]) * dy - (points[i][1] - first[1]) * dx) / length;
    if (d > far) {
      far = d;
      index = i;
    }
  }
  if (far <= tolerance) return [first, last];
  return [
    ...thin(points.slice(0, index + 1), tolerance).slice(0, -1),
    ...thin(points.slice(index), tolerance),
  ];
}

function grain(u, seed) {
  return (
    (Math.sin(u * 6.28 * 2.3 + seed) +
      0.5 * Math.sin(u * 6.28 * 5.1 + seed * 2.1) +
      0.33 * Math.sin(u * 6.28 * 9.7 + seed * 3.7)) /
    1.83
  );
}

function width(u, seed, profile) {
  const land = Math.sin((Math.min(1, u / BRUSH.land) * Math.PI) / 2) ** 0.8;
  const dry = Math.max(0, (u - profile.from) / (1 - profile.from)) ** 1.25;
  return (
    (profile.start + profile.swell * land - profile.dry * dry) * (1 + BRUSH.wobble * grain(u, seed))
  );
}

const d = (points) => points.map(([x, y]) => `${n(x)} ${n(y)}`).join("L");

function center(trace) {
  return soften(resample(trace.line, BRUSH.step), trace.soften ?? BRUSH.soften);
}

function outline(points, seed, profile, tolerance = 0.025) {
  const run = [0];
  for (let i = 1; i < points.length; i++) {
    run.push(
      run[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]),
    );
  }
  const total = run.at(-1);
  const frames = points.map((point, i) => {
    const a = points[Math.max(0, i - 2)];
    const b = points[Math.min(points.length - 1, i + 2)];
    const span = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return {
      point,
      tx: (b[0] - a[0]) / span,
      ty: (b[1] - a[1]) / span,
      w: width(run[i] / total, seed, profile) / 2,
    };
  });
  const left = unfold(frames.map((f) => [f.point[0] - f.ty * f.w, f.point[1] + f.tx * f.w]));
  const right = unfold(frames.map((f) => [f.point[0] + f.ty * f.w, f.point[1] - f.tx * f.w]));
  const cap = ({ point, tx, ty, w }, side) =>
    Array.from({ length: 7 }, (_, j) => {
      const turn = ((j + 1) / 8) * Math.PI;
      return [
        point[0] + side * w * (Math.sin(turn) * tx - Math.cos(turn) * ty),
        point[1] + side * w * (Math.cos(turn) * tx + Math.sin(turn) * ty),
      ];
    });
  return `M${d([
    ...thin(left, tolerance),
    ...cap(frames.at(-1), 1),
    ...thin(right, tolerance).reverse(),
    ...cap(frames[0], -1),
  ])}Z`;
}

export const ICONS = Object.fromEntries(
  Object.entries(TRACES).map(([name, trace], index) => {
    const points = center(trace);
    return [
      name,
      {
        d: outline(points, index + 1, INTERFACE),
        display: outline(points, index + 1, DISPLAY),
        trace: `M${d(thin(points, 0.04))}`,
        dot: trace.dot,
      },
    ];
  }),
);

export const ALERT_TRACES = {
  info: {
    line: line(arc(12, 12, 8.3, -115, 207)),
    dot: [12, 12, 2],
  },
  warn: {
    line: line([12.3, 3.8], [20.7, 19], [3.3, 19], [10.9, 5.9]),
    dot: [12, 14.6, 1.7],
  },
  fail: {
    line: line(arc(12, 12, 8.3, -135, 222), [17.4, 17.4]),
  },
};

export const ALERTS = Object.fromEntries(
  Object.entries(ALERT_TRACES).map(([tone, trace], index) => [
    tone,
    { d: outline(center(trace), ALERT.seed + index, ALERT), dot: trace.dot },
  ]),
);

function ring() {
  const { height, cap, run, inset, from, to, drift, bow, waver, seed } = RING;
  const cy = height / 2;
  const rx = cap - inset;
  const ry = cy - inset;
  const sway = (a) => 1 + waver * Math.sin(a * RAD * 2.3 + seed);
  const end = (cx, a0, a1) =>
    Array.from({ length: Math.floor((a1 - a0) / 3) + 1 }, (_, i) => {
      const a = a0 + i * 3;
      return [cx + rx * sway(a) * Math.cos(a * RAD), cy + ry * sway(a) * Math.sin(a * RAD)];
    });
  const side = (x0, x1, y, out) =>
    Array.from({ length: 15 }, (_, i) => {
      const t = (i + 1) / 16;
      return [x0 + (x1 - x0) * t, y + (out * bow * (1 - Math.cos(2 * Math.PI * t))) / 2];
    });
  const points = [
    ...end(cap, from, -90),
    ...side(cap, cap + run, cy - ry * sway(-90), -1),
    ...end(cap + run, -90, 90),
    ...side(cap + run, cap, cy + ry * sway(90), 1),
    ...end(cap, 90, to),
  ];
  return points.map(([x, y], i) => [x, y + (drift * i) / (points.length - 1)]);
}

export const RING_STROKE = outline(
  center({ line: ring(), soften: RING.soften }),
  RING.seed,
  RING.profile,
  RING.tolerance,
);
