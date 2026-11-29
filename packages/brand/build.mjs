import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { tokens } from "@ehloguild/tokens";
import { BARS, BOX, EDGE, FACE, HOLES, hole, PAPER, rect } from "./src/geometry.mjs";

const ROOT = import.meta.dirname;
const check = process.argv.includes("--check");
const color = tokens.light.color;

const mark = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BOX} ${BOX}">`,
  `<mask id="perf"><rect width="${BOX}" height="${BOX}" fill="#fff"/><g fill="#000">${HOLES.map(hole).join("")}</g></mask>`,
  `<g mask="url(#perf)" fill="${color["stamp-paper"]}">${rect(PAPER)}</g>`,
  `<g mask="url(#perf)" fill="none" stroke="${color["stamp-edge"]}" stroke-width="${EDGE.stroke}">${rect(EDGE)}</g>`,
  `<g fill="${color["stamp-airmail"]}">${rect(FACE)}</g>`,
  `<g fill="${color["stamp-paper"]}">${BARS.filter((b) => !b.reply)
    .map(rect)
    .join("")}</g>`,
  `<g fill="${color["stamp-reply"]}">${BARS.filter((b) => b.reply)
    .map(rect)
    .join("")}</g>`,
  "</svg>\n",
].join("");

const files = { "assets/mark.svg": mark };

const stale = [];
for (const [path, content] of Object.entries(files)) {
  const target = join(ROOT, path);
  if (check) {
    const current = await readFile(target, "utf8").catch(() => "");
    if (current !== content) stale.push(path);
  } else {
    await writeFile(target, content);
  }
}
if (stale.length > 0) {
  console.error(`brand: out of date, run just build: ${stale.join(", ")}`);
  process.exit(1);
}
console.log(`brand: ${Object.keys(files).length} file ${check ? "up to date" : "written"}`);
