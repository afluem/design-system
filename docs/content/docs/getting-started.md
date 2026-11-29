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

### Open the style guide

```bash
just preview
```

This builds the tokens and the mark, serves the living style guide on
`http://127.0.0.1:4321/preview/` and opens it. The switch at the top right
moves between System, Day shift (light) and Night shift (dark).
`?story=receipt` shows one section alone.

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
| `just preview`        | Build, then serve and open the style guide                           |
| `just docs`           | Refresh this site's kit files, then serve it with live reload        |
| `just docs-kit`       | Regenerate the kit files and token data this site commits            |
| `just hugo-kit <dir>` | Copy the kit into another Hugo + Hextra site                         |
| `just raster`         | Render the mark, lockups and favicons to PNG (macOS, Chrome, Pillow) |
| `just fmt`            | Biome format and lint fixes                                          |
| `just check`          | Lint, the contrast gate, the mark, the docs kit, and a docs build    |
