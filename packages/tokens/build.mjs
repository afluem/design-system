import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import StyleDictionary from "style-dictionary";

const ROOT = import.meta.dirname;
const src = (file) => join(ROOT, "src", file);
const dist = (file) => join(ROOT, "dist", file);

const PREFIX = "af";
const THEMES = ["dark", "light"];
const THEMED = ["color", "shadow", "offset"];

async function load(sources) {
  const sd = new StyleDictionary({
    source: sources,
    log: { verbosity: "silent" },
    platforms: { css: { transformGroup: "css" } },
  });
  const { allTokens } = await sd.getPlatformTokens("css");
  return allTokens.map((t) => ({
    path: t.path,
    name: t.path.join("-"),
    value: String(t.$type === "duration" ? t.original.$value : (t.$value ?? t.value)),
    description: t.$description ?? t.original?.$description ?? "",
  }));
}

const cssVar = (name) => `--${PREFIX}-${name}`;
const decl = (tokens, indent) =>
  tokens.map((t) => `${indent}${cssVar(t.name)}: ${t.value};`).join("\n");

const fail = (message) => {
  console.error(`tokens: ${message}`);
  process.exit(1);
};

const base = await load([src("base.json")]);
const baseNames = new Set(base.map((t) => t.name));
const themes = {};
for (const theme of THEMES) {
  const themed = (await load([src("base.json"), src(`theme.${theme}.json`)])).filter(
    (t) => !baseNames.has(t.name),
  );
  const stray = themed.filter((t) => !THEMED.includes(t.path[0]));
  if (stray.length > 0) {
    fail(`theme.${theme}.json may only hold ${THEMED.join(", ")} tokens, found ${stray[0].name}`);
  }
  themes[theme] = themed;
}
const SCALED = ["text"];
const infrastructure = (await load([src("base.json"), src("scale.infrastructure.json")])).filter(
  (t) => base.find((b) => b.name === t.name)?.value !== t.value,
);
for (const t of infrastructure) {
  if (!SCALED.includes(t.path[0]) || !baseNames.has(t.name)) {
    fail(`scale.infrastructure.json may only change text tokens of base.json, found ${t.name}`);
  }
}
const [first, ...rest] = THEMES;
for (const theme of rest) {
  const a = themes[first].map((t) => t.name);
  const b = new Set(themes[theme].map((t) => t.name));
  const missing = a.filter((n) => !b.has(n)).concat([...b].filter((n) => !a.includes(n)));
  if (missing.length > 0) {
    fail(`theme.${first}.json and theme.${theme}.json differ in: ${missing.join(", ")}`);
  }
}

const hex = (theme, name) => {
  const t = themes[theme].find((x) => x.name === `color-${name}`);
  if (!t) fail(`contrast.json names color.${name}, which ${theme} does not define`);
  if (!/^#[0-9a-f]{6}$/i.test(t.value)) fail(`color.${name} in ${theme} is not #rrggbb`);
  return t.value;
};
const luminance = (value) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(value.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const apca = (text, ground) => {
  const y = (value) => {
    const [r, g, b] = [1, 3, 5].map(
      (i) => (Number.parseInt(value.slice(i, i + 2), 16) / 255) ** 2.4,
    );
    const lum = 0.2126729 * r + 0.7151522 * g + 0.072175 * b;
    // biome-ignore lint/suspicious/noApproximativeNumericConstant: APCA 0.0.98G defines the soft-clamp exponent as 1.414
    return lum > 0.022 ? lum : lum + (0.022 - lum) ** 1.414;
  };
  const yt = y(text);
  const yb = y(ground);
  if (yb > yt) {
    const s = (yb ** 0.56 - yt ** 0.57) * 1.14;
    return s < 0.1 ? 0 : (s - 0.027) * 100;
  }
  const s = (yb ** 0.65 - yt ** 0.62) * 1.14;
  return s > -0.1 ? 0 : Math.abs((s + 0.027) * 100);
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const { pairs, email = [] } = JSON.parse(await readFile(src("contrast.json"), "utf8"));
const emailHex = (name) => {
  const t = base.find((x) => x.name === `email-color-${name}`);
  if (!t) fail(`contrast.json names email.color.${name}, which base.json does not define`);
  if (!/^#[0-9a-f]{6}$/i.test(t.value)) fail(`email.color.${name} is not #rrggbb`);
  return t.value;
};
const report = [];
const failures = [];
const checks = [
  ...THEMES.flatMap((theme) => pairs.map((pair) => [theme, pair, (name) => hex(theme, name)])),
  ...email.map((pair) => ["email", pair, emailHex]),
];
for (const [theme, [fg, bg, min, lc = 0], color] of checks) {
  const [f, b] = [color(fg), color(bg)];
  const r = ratio(f, b);
  const a = apca(f, b);
  report.push({ theme, fg, bg, min, ratio: Number(r.toFixed(2)), lc, apca: Math.round(a) });
  if (r < min) failures.push(`${theme}: ${fg} on ${bg} is ${r.toFixed(2)}:1, needs ${min}:1`);
  if (a < lc) failures.push(`${theme}: ${fg} on ${bg} is APCA Lc ${a.toFixed(0)}, needs Lc ${lc}`);
}
if (failures.length > 0) fail(`contrast below the floor\n  ${failures.join("\n  ")}`);

const themeVars = (theme, indent) =>
  `${decl(themes[theme], indent)}\n${indent}color-scheme: ${theme};`;

const still = base
  .filter((t) => t.path[0] === "duration")
  .map((t) => `    ${cssVar(t.name)}: 0s;`)
  .join("\n");

const tokensCss = `:root {
${decl(base, "  ")}
}

:root,
[data-theme="light"] {
${themeVars("light", "  ")}
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
${themeVars("dark", "    ")}
  }
}

[data-theme="dark"] {
${themeVars("dark", "  ")}
}

[data-density="dense"] {
${decl(infrastructure, "  ")}
}

@media (prefers-reduced-motion: reduce) {
  :root {
${still}
  }
}
`;

const strip = (t, n) => t.path.slice(n).join("-");
const pick = (root) => base.filter((t) => t.path[0] === root);
const textStyles = [...new Set(pick("text").map((t) => t.path[1]))];
const textTheme = textStyles
  .flatMap((style) => {
    const find = (item) => base.find((t) => t.path[1] === style && t.path[2] === item);
    const get = (item) => find(item) ?? fail(`text.${style} has no ${item}`);
    const lines = [`  --text-${style}: var(${cssVar(get("size").name)});`];
    lines.push(`  --text-${style}--line-height: var(${cssVar(get("line-height").name)});`);
    lines.push(`  --text-${style}--font-weight: var(${cssVar(get("weight").name)});`);
    const tracking = find("tracking");
    if (tracking) lines.push(`  --text-${style}--letter-spacing: var(${cssVar(tracking.name)});`);
    return lines;
  })
  .join("\n");

const tailwindCss = `@theme inline {
  --color-*: initial;
${themes.dark
  .filter((t) => t.path[0] === "color")
  .map((t) => `  --color-${strip(t, 1)}: var(${cssVar(t.name)});`)
  .join("\n")}
${pick("font")
  .map((t) => `  --font-${strip(t, 2)}: var(${cssVar(t.name)});`)
  .join("\n")}
${pick("radius")
  .map((t) => `  --radius-${strip(t, 1)}: var(${cssVar(t.name)});`)
  .join("\n")}
${themes.dark
  .filter((t) => t.path[0] === "shadow")
  .map((t) => `  --shadow-${strip(t, 1)}: var(${cssVar(t.name)});`)
  .join("\n")}
${pick("easing")
  .map((t) => `  --ease-${strip(t, 1)}: var(${cssVar(t.name)});`)
  .join("\n")}
  --spacing: var(${cssVar("space-1")});
${textTheme}
}
`;

const nest = (tokens, depth) => {
  const out = {};
  for (const t of tokens) {
    let node = out;
    const keys = t.path.slice(depth);
    keys.forEach((k, i) => {
      if (i === keys.length - 1) node[k] = t.value;
      else node = node[k] ??= {};
    });
  }
  return out;
};

const values = {
  base: nest(base, 0),
  infrastructure: nest(infrastructure, 0),
  dark: nest(themes.dark, 0),
  light: nest(themes.light, 0),
};

const table = [
  ...base.map((t) => ({
    name: t.name,
    variable: cssVar(t.name),
    group: t.path[0],
    value: t.value,
    description: t.description,
  })),
  ...infrastructure.map((t) => ({
    name: t.name,
    variable: cssVar(t.name),
    group: t.path[0],
    infrastructure: t.value,
    description: t.description,
  })),
  ...themes.light.map((t) => ({
    name: t.name,
    variable: cssVar(t.name),
    group: t.path[0],
    light: t.value,
    dark: themes.dark.find((d) => d.name === t.name)?.value,
    description: t.description,
  })),
];

const indexJs = `export const tokens = ${JSON.stringify(values, null, 2)};\n`;
const shape = (node, indent) =>
  typeof node === "string"
    ? "string"
    : `{\n${Object.entries(node)
        .map(([k, val]) => `${indent}  ${JSON.stringify(k)}: ${shape(val, `${indent}  `)};`)
        .join("\n")}\n${indent}}`;
const indexDts = `export declare const tokens: ${shape(values, "")};\n`;

await mkdir(dist(""), { recursive: true });
await Promise.all([
  writeFile(dist("tokens.css"), tokensCss),
  writeFile(dist("tailwind.css"), tailwindCss),
  writeFile(dist("index.js"), indexJs),
  writeFile(dist("index.d.ts"), indexDts),
  writeFile(dist("contrast.json"), `${JSON.stringify(report, null, 2)}\n`),
  writeFile(dist("tokens.json"), `${JSON.stringify(table, null, 2)}\n`),
]);
console.log(
  `tokens: ${base.length} base, ${themes.dark.length} per theme, ${infrastructure.length} infrastructure, ${report.length} contrast pairs -> dist/`,
);
