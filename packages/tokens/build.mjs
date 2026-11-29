import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import StyleDictionary from "style-dictionary";

const ROOT = import.meta.dirname;
const src = (file) => join(ROOT, "src", file);
const dist = (file) => join(ROOT, "dist", file);

const PREFIX = "eg";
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
const [first, ...rest] = THEMES;
for (const theme of rest) {
  const a = themes[first].map((t) => t.name);
  const b = new Set(themes[theme].map((t) => t.name));
  const missing = a.filter((n) => !b.has(n)).concat([...b].filter((n) => !a.includes(n)));
  if (missing.length > 0) {
    fail(`theme.${first}.json and theme.${theme}.json differ in: ${missing.join(", ")}`);
  }
}

const LAYERS = ["console"];
const leafNames = (node, path = []) =>
  Object.entries(node).flatMap(([k, val]) => {
    if (k.startsWith("$")) return [];
    if (val && typeof val === "object" && "$value" in val) return [[...path, k].join("-")];
    return val && typeof val === "object" ? leafNames(val, [...path, k]) : [];
  });
const layers = {};
for (const layer of LAYERS) {
  const declared = {};
  const merged = {};
  for (const theme of THEMES) {
    const file = `layer.${layer}.${theme}.json`;
    declared[theme] = leafNames(JSON.parse(await readFile(src(file), "utf8")));
    const known = new Set(themes[theme].map((t) => t.name));
    const unknown = declared[theme].filter((n) => !known.has(n));
    if (unknown.length > 0) {
      fail(`${file} may only override tokens of theme.${theme}.json, found ${unknown.join(", ")}`);
    }
    merged[theme] = (await load([src("base.json"), src(`theme.${theme}.json`), src(file)])).filter(
      (t) => known.has(t.name),
    );
  }
  const a = declared[first];
  const b = new Set(declared[rest[0]]);
  const missing = a.filter((n) => !b.has(n)).concat([...b].filter((n) => !a.includes(n)));
  if (missing.length > 0) {
    fail(
      `layer.${layer}.${first}.json and layer.${layer}.${rest[0]}.json differ in: ${missing.join(", ")}`,
    );
  }
  const changed = new Set(a);
  for (const theme of THEMES) {
    for (const t of merged[theme]) {
      if (themes[theme].find((x) => x.name === t.name)?.value !== t.value) changed.add(t.name);
    }
  }
  layers[layer] = Object.fromEntries(
    THEMES.map((theme) => [theme, merged[theme].filter((t) => changed.has(t.name))]),
  );
}

const resolved = (theme, layer) => {
  if (layer === "brand") return themes[theme];
  const over = new Map(layers[layer][theme].map((t) => [t.name, t]));
  return themes[theme].map((t) => over.get(t.name) ?? t);
};

const hex = (theme, name, layer = "brand") => {
  const t = resolved(theme, layer).find((x) => x.name === `color-${name}`);
  if (!t) fail(`contrast.json names color.${name}, which ${theme} does not define`);
  if (!/^#[0-9a-f]{6}$/i.test(t.value)) fail(`color.${name} in ${theme} ${layer} is not #rrggbb`);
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
const { pairs } = JSON.parse(await readFile(src("contrast.json"), "utf8"));
const report = [];
const failures = [];
for (const layer of ["brand", ...LAYERS]) {
  for (const theme of THEMES) {
    for (const [fg, bg, min, lc = 0] of pairs) {
      const [f, b] = [hex(theme, fg, layer), hex(theme, bg, layer)];
      const r = ratio(f, b);
      const a = apca(f, b);
      report.push({
        layer,
        theme,
        fg,
        bg,
        min,
        ratio: Number(r.toFixed(2)),
        lc,
        apca: Math.round(a),
      });
      if (r < min) {
        failures.push(`${layer} ${theme}: ${fg} on ${bg} is ${r.toFixed(2)}:1, needs ${min}:1`);
      }
      if (a < lc) {
        failures.push(
          `${layer} ${theme}: ${fg} on ${bg} is APCA Lc ${a.toFixed(0)}, needs Lc ${lc}`,
        );
      }
    }
  }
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
${LAYERS.map((layer) => {
  const at = `[data-layer="${layer}"]`;
  const notLight = `:not([data-theme="light"], [data-theme="light"] *)`;
  return `
${at},
${at} [data-theme="light"] {
${decl(layers[layer].light, "  ")}
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"])${at},
  :root:not([data-theme="light"]) ${at}${notLight} {
${decl(layers[layer].dark, "    ")}
  }
}

[data-theme="dark"]${at},
[data-theme="dark"] ${at}${notLight},
${at} [data-theme="dark"] {
${decl(layers[layer].dark, "  ")}
}`;
}).join("\n")}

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

const STEPS = [
  [50, hex("light", "surface-raised")],
  [100, hex("light", "surface-sunken")],
  [200, hex("light", "line")],
  [300, hex("light", "line-strong")],
  [400, hex("dark", "ink-muted")],
  [500, hex("light", "control-border")],
  [600, hex("light", "ink-muted")],
  [700, hex("dark", "control-border")],
  [800, hex("dark", "line-strong")],
  [900, hex("dark", "surface-hover")],
  [950, hex("dark", "surface-raised")],
];
const ramp = (family) => STEPS.map(([n, val]) => `  --hx-color-${family}-${n}: ${val};`).join("\n");
const v = (name) => `var(${cssVar(name)})`;
const hsl = (value) => {
  const [r, g, b] = [1, 3, 5].map((i) => Number.parseInt(value.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  const sat = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (d !== 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
  }
  const deg = Math.round((h * 60 + 360) % 360);
  return { h: `${deg}deg`, s: `${Math.round(sat * 100)}%`, l: `${Math.round(l * 100)}%` };
};
const primary = (theme) => {
  const p = hsl(hex(theme, "airmail"));
  return `  --primary-hue: ${p.h};\n  --primary-saturation: ${p.s};\n  --primary-lightness: ${p.l};`;
};

const hextraCss = `:root {
${decl(base, "  ")}
${decl(themes.light, "  ")}
}

.dark {
${decl(themes.dark, "  ")}
}
${LAYERS.map(
  (layer) => `
[data-layer="${layer}"] {
${decl(layers[layer].light, "  ")}
}

.dark [data-layer="${layer}"] {
${decl(layers[layer].dark, "  ")}
}`,
).join("\n")}

:root {
  --hx-font-sans: ${v("font-family-sans")};
  --hx-font-mono: ${v("font-family-mono")};
  --hx-color-dark: ${hex("dark", "surface")};
  --hx-color-white: ${hex("light", "surface")};
${ramp("gray")}
${ramp("slate")}
${ramp("neutral")}
${primary("light")}
}

.dark {
${primary("dark")}
}

@media (prefers-reduced-motion: reduce) {
  :root {
${still}
  }
}

body {
  background-color: ${v("color-surface")};
  color: ${v("color-ink")};
  font-family: ${v("font-family-sans")};
}

.content {
  font-size: ${v("text-doc-body-size")};
  line-height: ${v("text-doc-body-line-height")};
}

.content h1,
.content h2,
.content h3,
.content h4 {
  color: ${v("color-ink")};
  font-weight: 600;
}

.content h1 {
  font-family: ${v("font-family-display")};
  font-weight: ${v("text-doc-title-weight")};
  font-size: ${v("text-doc-title-size")};
  line-height: ${v("text-doc-title-line-height")};
  letter-spacing: ${v("text-doc-title-tracking")};
}

.content h2 {
  font-size: ${v("text-doc-h2-size")};
  line-height: ${v("text-doc-h2-line-height")};
  letter-spacing: ${v("text-doc-h2-tracking")};
  border-bottom: 1px dashed ${v("color-line-strong")};
}

.content h3 {
  font-size: ${v("text-doc-h3-size")};
  line-height: ${v("text-doc-h3-line-height")};
}

.content :where(a):not(:where(.not-prose, .not-prose *, [class*="eg-"])) {
  color: ${v("color-airmail-text")};
  text-decoration-color: currentColor;
  text-underline-offset: 3px;
}

.content :where(code):not(:where(pre code, .hextra-code-block code, .not-prose, .not-prose *)) {
  font-family: ${v("font-family-mono")};
  font-size: 0.875em;
  background: ${v("color-surface-sunken")};
  border: 1px solid ${v("color-line")};
  border-radius: ${v("radius-sm")};
  padding: 0.1em 0.35em;
}

.content pre,
.hextra-code-block pre {
  background: ${v("color-surface-sunken")} !important;
  color: ${v("color-ink")};
  font-family: ${v("font-family-mono")};
  font-size: ${v("text-code-size")};
  line-height: ${v("text-code-line-height")};
  font-weight: 400 !important;
  border: 1px solid ${v("color-line")};
  border-radius: ${v("radius-md")} !important;
}

.content pre code,
.hextra-code-block code {
  font-weight: 400 !important;
}

.hextra-code-block .hextra-code-filename {
  top: 1px;
  left: 1px;
  width: calc(100% - 2px);
  background: ${v("color-surface-sunken")};
  color: ${v("color-ink-muted")};
  font-family: ${v("font-family-mono")};
  font-size: ${v("text-caption-size")};
  border-bottom: 1px dashed ${v("color-line-strong")};
  border-radius: calc(${v("radius-md")} - 1px) calc(${v("radius-md")} - 1px) 0 0;
}

.chroma,
.chroma span {
  color: ${v("color-ink")} !important;
  background: transparent !important;
  font-style: normal !important;
  font-weight: 400 !important;
}

.chroma :is(.c, .c1, .ch, .cm, .cp, .cpf, .cs, .ln, .lnt) {
  color: ${v("color-ink-muted")} !important;
}

.chroma :is(.k, .kc, .kd, .kn, .kp, .kr, .kt) {
  font-weight: 600 !important;
}

h1.hx\\:bg-clip-text {
  background-image: none;
  color: ${v("color-ink")};
  font-family: ${v("font-family-display")};
  font-weight: 800;
  letter-spacing: ${v("text-display-xl-tracking")};
}

a.not-prose.hx\\:bg-primary-600 {
  background-color: ${v("color-airmail")};
  color: ${v("color-on-airmail")};
  border: 0;
  border-radius: ${v("radius-sm")};
  box-shadow: ${v("shadow-edge-primary")}, ${v("shadow-stamp")};
  transition: transform ${v("duration-fast")} ${v("easing-out")}, box-shadow ${v("duration-fast")} ${v("easing-out")}, background-color ${v("duration-fast")} ${v("easing-out")};
}

a.not-prose.hx\\:bg-primary-600:hover {
  background-color: ${v("color-airmail-hover")};
}

a.not-prose.hx\\:bg-primary-600:active {
  background-color: ${v("color-airmail-press")};
  transform: translate(${v("offset-press")}, ${v("offset-press")});
  box-shadow: ${v("shadow-edge-primary")};
}

:where(a, button, input, summary):focus-visible {
  outline: 2px solid ${v("color-focus")};
  outline-offset: 2px;
  box-shadow: none;
}

.hextra-feature-card {
  background: ${v("color-surface-raised")};
  border-color: ${v("color-line")} !important;
  border-radius: ${v("radius-lg")} !important;
  transition: border-color ${v("duration-fast")} ${v("easing-out")};
}

a.hextra-feature-card:hover {
  border-color: ${v("color-ink")} !important;
}

.hextra-feature-card::before {
  display: none;
}

.hextra-feature-card h3 {
  font-family: ${v("font-family-display")};
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

:is(.eg-install, .eg-receipt, .eg-note):not(.eg-hero *, .eg-section > *) {
  margin-top: ${v("space-6")};
}

.eg-rubber {
  margin-top: ${v("space-4")};
}

.hextra-max-page-width:has(.eg-demo--flush) .hextra-toc {
  display: none;
}

.hextra-max-page-width:has(.eg-demo--flush) .hextra-max-content-width {
  max-width: none;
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
  dark: nest(themes.dark, 0),
  light: nest(themes.light, 0),
  layers: Object.fromEntries(
    LAYERS.map((layer) => [
      layer,
      { dark: nest(resolved("dark", layer), 0), light: nest(resolved("light", layer), 0) },
    ]),
  ),
};

const table = [
  ...base.map((t) => ({
    name: t.name,
    variable: cssVar(t.name),
    group: t.path[0],
    value: t.value,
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
  ...LAYERS.flatMap((layer) =>
    layers[layer].light.map((t) => ({
      name: t.name,
      variable: cssVar(t.name),
      group: `layer-${layer}`,
      light: t.value,
      dark: layers[layer].dark.find((d) => d.name === t.name)?.value,
      description:
        t.description !== themes.light.find((x) => x.name === t.name)?.description
          ? t.description
          : `Console: derived from the overrides above.`,
    })),
  ),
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
  writeFile(dist("hextra.css"), hextraCss),
  writeFile(dist("index.js"), indexJs),
  writeFile(dist("index.d.ts"), indexDts),
  writeFile(dist("contrast.json"), `${JSON.stringify(report, null, 2)}\n`),
  writeFile(dist("tokens.json"), `${JSON.stringify(table, null, 2)}\n`),
]);
console.log(
  `tokens: ${base.length} base, ${themes.dark.length} per theme, ${LAYERS.map((l) => `${layers[l].dark.length} in layer ${l}`).join(", ")}, ${report.length} contrast pairs -> dist/`,
);
