import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { tokens } from "@afluem/tokens";
import { AVATAR, BOX, EDGE, FACE, GLYPH, PAPER, rect, STROKE, TRACE } from "./src/geometry.mjs";
import { ALERTS, BRUSH, ICON_BOX, ICONS, RING, RING_STROKE } from "./src/icons.mjs";

const ROOT = import.meta.dirname;
const check = process.argv.includes("--check");
const color = tokens.light.color;

const mark = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BOX} ${BOX}">`,
  `<g fill="${color["stamp-paper"]}" stroke="${color["stamp-edge"]}" stroke-width="${EDGE.stroke}">${rect(PAPER)}</g>`,
  `<g fill="${color["stamp-airmail"]}">${rect(FACE)}</g>`,
  `<path fill="${color["stamp-paper"]}" d="${STROKE}"/>`,
  "</svg>\n",
].join("");

const center = BOX / 2;
const avatar = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BOX} ${BOX}">`,
  `<rect width="${BOX}" height="${BOX}" fill="${color["stamp-airmail"]}"/>`,
  `<g transform="translate(${center} ${center}) scale(${AVATAR.scale}) translate(-${center} -${center})">`,
  `<path fill="${color["stamp-paper"]}" d="${STROKE}"/>`,
  "</g></svg>\n",
].join("");

const box = `${GLYPH.x} ${GLYPH.y} ${GLYPH.size} ${GLYPH.size}`;
const glyph = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">`,
  `<path fill="${color["stamp-ink"]}" d="${STROKE}"/>`,
  "</svg>\n",
].join("");

const kebab = (name) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

function icon(drawing, outline) {
  const dot = drawing.dot
    ? `<circle cx="${drawing.dot[0]}" cy="${drawing.dot[1]}" r="${drawing.dot[2]}"/>`
    : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ICON_BOX}" fill="currentColor"><path d="${outline}"/>${dot}</svg>\n`;
}

const drawings = [
  `export const BOX = "${ICON_BOX}";`,
  `export const MASK = ${BRUSH.mask};`,
  "",
  "export interface Drawing {",
  "  d: string;",
  "  trace: string;",
  "  dot?: readonly [cx: number, cy: number, r: number];",
  "}",
  "",
  "export const DRAWINGS = {",
  ...Object.entries(ICONS).flatMap(([name, drawing]) => [
    `  ${name}: {`,
    `    d: "${drawing.d}",`,
    "    trace:",
    `      "${drawing.trace}",`,
    ...(drawing.dot ? [`    dot: [${drawing.dot.join(", ")}],`] : []),
    "  },",
  ]),
  "} as const satisfies Record<string, Drawing>;",
  "",
].join("\n");

const alertDrawings = [
  `export const BOX = "${ICON_BOX}";`,
  "",
  "export interface AlertDrawing {",
  "  d: string;",
  "  dot?: readonly [cx: number, cy: number, r: number];",
  "}",
  "",
  "export const DRAWINGS = {",
  ...Object.entries(ALERTS).flatMap(([tone, drawing]) => [
    `  ${tone}: {`,
    `    d: "${drawing.d}",`,
    ...(drawing.dot ? [`    dot: [${drawing.dot.join(", ")}],`] : []),
    "  },",
  ]),
  "} as const satisfies Record<string, AlertDrawing>;",
  "",
].join("\n");

const ringSlices = {
  start: [0, RING.cap],
  run: [RING.cap, RING.run],
  end: [RING.cap + RING.run, RING.cap],
};

const ringMask = ([x, width]) =>
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none' viewBox='${x} 0 ${width} ${RING.height}'%3E%3Cpath d='${RING_STROKE}'/%3E%3C/svg%3E`;

const files = {
  "assets/mark.svg": () => mark,
  "assets/avatar.svg": () => avatar,
  "assets/glyph.svg": () => glyph,
  ...Object.fromEntries(
    Object.entries(ICONS).flatMap(([name, drawing]) => [
      [`assets/icons/${kebab(name)}.svg`, () => icon(drawing, drawing.d)],
      [`assets/icons/display/${kebab(name)}.svg`, () => icon(drawing, drawing.display)],
    ]),
  ),
  ...Object.fromEntries(
    Object.entries(ALERTS).map(([tone, drawing]) => [
      `assets/icons/alert/${tone}.svg`,
      () => icon(drawing, drawing.d),
    ]),
  ),
  "../react/src/page-icon/drawings.ts": () => drawings,
  "../react/src/alert/drawings.ts": () => alertDrawings,
  "../ui/src/components.css": (css) =>
    [
      [
        /(data:image\/svg\+xml,%3Csvg xmlns='http:\/\/www\.w3\.org\/2000\/svg' viewBox=')[^']*('%3E%3Cpath d=')[^']*(')/g,
        `$1${box}$2${STROKE}$3`,
      ],
      [/(--af-alert-ring-cap: )[^;]*(;)/, `$1${RING.cap}px$2`],
      ...Object.entries(ringSlices).map(([slice, span]) => [
        new RegExp(`(--af-alert-ring-${slice}: url\\(")[^"]*("\\);)`),
        `$1${ringMask(span)}$2`,
      ]),
    ].reduce((text, [pattern, replacement]) => swap(text, pattern, replacement), css),
  "../react/src/loader/loader.tsx": (tsx) =>
    [
      [/(const BOX = )[^;]*(;)/, `$1${BOX}$2`],
      [/(const SCALE = )[^;]*(;)/, `$1${AVATAR.scale}$2`],
      [/(const STROKE =\s*")[^"]*(";)/, `$1${STROKE}$2`],
      [/(const TRACE =\s*")[^"]*(";)/, `$1${TRACE}$2`],
    ].reduce((text, [pattern, replacement]) => swap(text, pattern, replacement), tsx),
  "../react/src/avatar/avatar.tsx": (tsx) =>
    swap(
      swap(tsx, /(const GLYPH_BOX = ")[^"]*(";)/, `$1${box}$2`),
      /(const GLYPH =\s*")[^"]*(";)/,
      `$1${STROKE}$2`,
    ),
};

function swap(text, pattern, replacement) {
  if (!pattern.test(text)) throw new Error(`brand: ${pattern} not found`);
  pattern.lastIndex = 0;
  return text.replace(pattern, replacement);
}

const stale = [];
for (const [path, make] of Object.entries(files)) {
  const target = join(ROOT, path);
  const current = await readFile(target, "utf8").catch(() => "");
  const content = make(current);
  if (check) {
    if (current !== content) stale.push(path);
  } else if (current !== content) {
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, content);
  }
}
if (stale.length > 0) {
  console.error(`brand: out of date, run just build: ${stale.join(", ")}`);
  process.exit(1);
}
console.log(`brand: ${Object.keys(files).length} files ${check ? "up to date" : "written"}`);
