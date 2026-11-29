import { readFileSync } from "node:fs";

const file = new URL("./src/components.css", import.meta.url);
const css = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const lettering = /\.af-(stamp|rubber|avatar|initials)/;
const allowed = /^(var\(--af-text-[a-z-]+-size\)|inherit)$/;
const failures = [];

for (const [, selector, body] of css.matchAll(/([^{}@;]+)\{([^{}]*)\}/g)) {
  const name = selector.trim().replace(/\s+/g, " ");
  for (const [, value] of body.matchAll(/font-size:\s*([^;]+);/g)) {
    if (allowed.test(value.trim()) || lettering.test(name)) continue;
    failures.push(`${name}: font-size ${value.trim()}`);
  }
}

if (failures.length > 0) {
  console.error("ui: font sizes outside the type scale");
  for (const line of failures) console.error(`  ${line}`);
  console.error("  use a --af-text-*-size token (design.md, Typography)");
  process.exit(1);
}
console.log("ui: every font size is a text token");
