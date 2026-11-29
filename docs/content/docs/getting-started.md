---

title: "Getting started"
weight: 2
description: "Build the tokens, open the style guide, and use the components in a page or a Hugo site."
---

{{% steps %}}

### Install

Requires Node.js 22, pnpm 12 and `just`. The docs site also needs Go 1.27.

```bash
git clone https://github.com/ehloguild/design-system
cd design-system
just install
```

### Open the docs

```bash
just docs
```

This builds the tokens and the mark, refreshes the kit and serves this site
with live reload on `http://localhost:1313/`. Every component is live on its
page, and the theme switch sits at the bottom of the sidebar. The published
copy is at https://ehloguild.github.io/design-system/.

### Use the components in a page

Load the fonts, the tokens and the components, in that order:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap">
<link rel="stylesheet" href="packages/tokens/dist/tokens.css">
<link rel="stylesheet" href="packages/ui/src/components.css">
```

Then use the `eg-` classes from [Components](../components/).

### Or theme a Hugo site

```bash
just hugo-kit ../smtpcheck/docs
```

See [Docs sites](../surfaces/docs-sites/) for what it writes.

{{% /steps %}}

## Commands

| Command               | What it does                                                         |
| --------------------- | -------------------------------------------------------------------- |
| `just build`          | Build the tokens into `packages/tokens/dist`, regenerate the mark    |
| `just docs`           | Refresh this site's kit files, then serve it with live reload        |
| `just docs-kit`       | Regenerate the kit files and token data this site commits            |
| `just hugo-kit <dir>` | Copy the kit into another Hugo + Hextra site                         |
| `just raster`         | Render the mark, lockups and favicons to PNG (macOS, Chrome, Pillow) |
| `just fmt`            | Biome format and lint fixes                                          |
| `just check`          | Lint, the contrast gate, the mark, the docs kit, and a docs build    |
