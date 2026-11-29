---

title: "Docs sites"
weight: 1
description: "Theme a Hugo + Hextra site with one command, as this site is."
---

Every EHLO Guild docs site is Hugo with the Hextra theme. This site is one of
them and is themed the same way.

```bash
just hugo-kit ../smtpcheck/docs
```

| Written to                                | From                                                 |
| ----------------------------------------- | ---------------------------------------------------- |
| `assets/css/custom.css` (overwritten)     | `packages/tokens/dist/hextra.css` + `components.css` |
| `layouts/_shortcodes/*.html`              | `templates/hugo/layouts/_shortcodes`                 |
| `layouts/_partials/custom/head-end.html`  | the fonts and the kit script (copy, segmented, tabs) |
| `static/images/logo.svg`, `logo-dark.svg` | `packages/brand/assets/mark.svg`                     |
| `static/favicon.svg`                      | `packages/brand/assets/mark.svg`                     |
| `static/favicon.ico`, PNG favicons        | `packages/brand/assets/favicons` (`just raster`)     |

Then merge `templates/hugo/hugo.yaml` into the site's `hugo.yaml` by hand.

## Rules

- `custom.css` is generated; a project adds no CSS of its own. A missing style
  is added to the design system and synced.
- Feature cards and hero elements carry no inline colors or gradients.
- Every page has a Markdown version and the site serves `llms.txt`.

## This site

This site commits its kit files so CI needs only Go. `just docs-kit`
regenerates them; `just check` fails when they differ from the build.
The [Tokens](../../reference/tokens/) and [Contrast](../../reference/contrast/)
pages read `data/eg/tokens.json` and `data/eg/contrast.json`, copied from the
token build.
