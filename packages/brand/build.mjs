import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { tokens } from "@afluem/tokens";
import { AVATAR, BARS, BOX, EDGE, FACE, PAPER, rect } from "./src/geometry.mjs";

const ROOT = import.meta.dirname;
const check = process.argv.includes("--check");
const color = tokens.light.color;

const mark = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BOX} ${BOX}">`,
  `<g fill="${color["stamp-paper"]}" stroke="${color["stamp-edge"]}" stroke-width="${EDGE.stroke}">${rect(PAPER)}</g>`,
  `<g fill="${color["stamp-airmail"]}">${rect(FACE)}</g>`,
  `<g fill="${color["stamp-paper"]}">${BARS.filter((b) => !b.reply)
    .map(rect)
    .join("")}</g>`,
  `<g fill="${color["stamp-reply"]}">${BARS.filter((b) => b.reply)
    .map(rect)
    .join("")}</g>`,
  "</svg>\n",
].join("");

const center = BOX / 2;
const avatar = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BOX} ${BOX}">`,
  `<rect width="${BOX}" height="${BOX}" fill="${color["stamp-airmail"]}"/>`,
  `<g transform="translate(${center} ${center}) scale(${AVATAR.scale}) translate(-${center} -${center})">`,
  `<g fill="${color["stamp-paper"]}">${BARS.filter((b) => !b.reply)
    .map(rect)
    .join("")}</g>`,
  `<g fill="${color["stamp-reply"]}">${BARS.filter((b) => b.reply)
    .map(rect)
    .join("")}</g>`,
  "</g></svg>\n",
].join("");

const files = { "assets/mark.svg": mark, "assets/avatar.svg": avatar };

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
console.log(`brand: ${Object.keys(files).length} files ${check ? "up to date" : "written"}`);
