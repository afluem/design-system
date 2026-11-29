<img alt="EHLO Guild" src="packages/brand/assets/mark.svg" width="48" height="48">

# EHLO Guild design system: Postmaster

The identity behind every EHLO Guild home page, documentation site, README,
tool and the self-hosted platform console: the guild as a sorting office.
Every tool is a stamp, every session gets a receipt, every result gets a rubber
stamp, printed in one warm ink on envelope paper by day and on warm charcoal by
night. Airmail blue is the only brand color in the interface.

`design.md` is the rule book for people and agents. Read it before any visual
or copy change in an EHLO Guild repository.

```
just preview
```

builds the tokens and the mark, serves the living style guide on
http://127.0.0.1:4321/preview/ and opens it. It shows the mark, color, type,
voice, every component and the console kit with an example overview page, in
the day shift (light) and night shift (dark) themes. `?story=<section>` isolates one section, for example
`/preview/?story=receipt`. Set `PORT` to change the port and `NO_OPEN=1` to
skip opening the browser.

```
.
|-- design.md           the rules: principles, voice, logo, color, layers, type, components, docs, READMEs
|-- packages/
|   |-- tokens/         DTCG JSON built by Style Dictionary, with a contrast gate
|   |-- brand/          the mark geometry and the generated mark.svg
|   `-- ui/             components.css: the counter objects and the console kit
|-- preview/            the living style guide (index.html, serve.mjs)
|-- docs/               the documentation site, Hugo + Hextra themed by this system
|-- templates/
|   |-- README.md       the README every repository starts from
|   `-- hugo/           Hextra shortcodes, the font head partial, hugo.yaml settings
`-- justfile
```

```
just install                      # pnpm install --frozen-lockfile
just build                        # build the tokens, then regenerate the mark
just preview                      # build, then serve and open the style guide
just docs                         # refresh the docs kit, then serve the docs site with live reload
just docs-kit                     # regenerate the kit files and token data the docs site commits
just docs-build                   # build the docs site into docs/public (Go only)
just fmt                          # Biome format and lint fixes
just check                        # Biome, the contrast gate, the mark, the docs kit up to date, a docs build
just hugo-kit ../<project>/docs   # copy the docs kit into a Hugo + Hextra site
```

## Tokens

`packages/tokens/src` holds the values as DTCG JSON: `base.json` (fonts, type
scales, space, radius, sizes, durations, easing), `theme.light.json` and
`theme.dark.json` (colors, shadows and the press offset, the same names in
both), `layer.console.light.json` and `layer.console.dark.json` (the console
layer: the grounds, lines, ink and button shadows it overrides), and
`contrast.json` (the pairs the build checks, with WCAG 2 and APCA floors). `pnpm --filter @ehloguild/tokens
build` writes:

- `dist/tokens.css`: `--eg-*` variables, light first, dark under
  `prefers-color-scheme: dark`; `data-theme` on any element forces a theme for
  that subtree, and `data-layer="console"` switches the subtree to the console
  layer.
- `dist/tailwind.css`: a Tailwind CSS 4 `@theme inline` block without the
  default palette.
- `dist/hextra.css`: the Hextra theme mapped onto the tokens.
- `dist/index.js`: resolved values for SVG generation and other places that
  cannot read CSS variables.
- `dist/contrast.json`: the WCAG 2 ratio and APCA Lc of every checked pair, per
  layer and theme.

The build stops when the theme files differ, when a text style is incomplete,
or when a pair is under its WCAG or APCA floor. `dist/` is not committed.

## Mark and components

`packages/brand/src/geometry.mjs` defines the stamp and its four bars;
`just build` writes `packages/brand/assets/mark.svg`, and `just check` fails
when the file differs from what the geometry produces.

`packages/ui/src/components.css` is plain CSS on the `--eg-*` variables: load
`tokens.css`, then `components.css`, then the fonts from `design.md`.

## Docs sites

`just hugo-kit <docs-dir>` writes into a Hugo site that uses Hextra:

- `assets/css/custom.css` (overwritten): `dist/hextra.css` plus
  `components.css`
- `layouts/_shortcodes/`: `install`, `receipt`, `rubber`, `status`, `stamp`,
  `postmark`, `note`, `example`
- `layouts/_partials/custom/head-end.html`: the fonts
- `static/images/logo.svg`, `static/images/logo-dark.svg`, `static/favicon.svg`
  and the PNG and ICO favicons from `packages/brand/assets/favicons`
  (`just raster` regenerates them on macOS with Chrome and Pillow)

Merge `templates/hugo/hugo.yaml` into the site's `hugo.yaml` by hand.

```
{{< install command="go install github.com/ehloguild/<project>/cmd/<project>@latest" >}}

{{< receipt target="smtp.example.com:587" >}}
<span class="eg-c">C:</span> connect 203.0.113.25:587    <span class="eg-dim">24.1ms</span>
<span class="eg-s">S:</span> 220 smtp.example.com ESMTP   <span class="eg-dim">18.4ms</span>
{{< /receipt >}}

{{< rubber status="ok" word="Delivered" code="250" >}}
```

## Documentation site

`docs/` is the documentation of this system, built with Hugo and Hextra and
themed by its own kit: `just docs` serves it on http://localhost:1313/.
It commits the kit files and `data/eg/tokens.json` and `contrast.json`, so
`.github/workflows/docs.yml` builds it with Go alone and publishes it to
GitHub Pages; `just check` fails when they differ from the build.
`.github/workflows/ci.yml` runs `just install` and `just check` on every
pull request and every push to `main`. The
Tokens and Contrast reference pages are generated from that data.

Requires Node.js 22, pnpm 12, and Go 1.27 for the docs site. Dependencies are
pinned to exact versions.

## Project

Pre-release: tokens and class names may change before v1.0.
[Contributing](.github/CONTRIBUTING.md) | [Security](.github/SECURITY.md) |
[Apache-2.0](LICENSE)

The three typefaces (Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono) are
loaded from Google Fonts under the SIL Open Font License 1.1 and are not
part of this repository.
