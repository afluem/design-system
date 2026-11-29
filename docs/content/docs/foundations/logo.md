---

title: "Logo"
weight: 3
description: "The stamp mark: geometry, colors, lockup and what never to do with it."
---

The mark is a postage stamp. A perforated paper margin holds an airmail blue
face; on the face, four bars draw an SMTP exchange: client lines start at the
left, server replies end at the right, and the last reply is coral.

{{< example source="false" label="The mark at 96, 48, 24 and 16 pixels" >}}
<img src="../../../images/logo.svg" width="96" height="96" alt="EHLO Guild mark">
<img src="../../../images/logo.svg" width="48" height="48" alt="">
<img src="../../../images/logo.svg" width="24" height="24" alt="">
<img src="../../../images/logo.svg" width="16" height="16" alt="">
{{< /example >}}

## Geometry

In a 32-unit box, from `packages/brand/src/geometry.mjs`:

| Part  | Value                                                                                   |
| ----- | --------------------------------------------------------------------------------------- |
| Paper | 2 to 30, holes of radius 1.2 every 4 units, centered on each edge                       |
| Face  | 5 to 27, corner radius 0.6                                                              |
| Bars  | 3 high, 4.4 apart, first centered at y 9.4; client bars from x 7.5, server bars to 24.5 |
| Lines | client to 16, server from 12, client to 19, server from 17.5 (the reply)                |

`just build` writes `packages/brand/assets/mark.svg` from the geometry and the
tokens; `just check` fails when the file was edited by hand.

## Colors

Printed ink does not change with the theme: `stamp-paper` (#fbf8f1) for the
margin and bars, `stamp-edge` (#d8ccb3) for the hairline inside the paper edge
that keeps the stamp visible on paper grounds, `stamp-airmail` (#2451b3) for
the face, `stamp-reply` (#ff9478) for the reply bar. One file serves the
favicon, the navbar in both themes and READMEs.

## Files

| File                                            | Use                                              |
| ----------------------------------------------- | ------------------------------------------------ |
| `packages/brand/assets/mark.svg`                | Web, docs, READMEs, favicon                      |
| `packages/brand/assets/png/mark-{16..1024}.png` | Transparent PNG mark in seven sizes              |
| `packages/brand/assets/png/lockup-on-light.png` | Mark and "EHLO Guild" in ink, for light grounds  |
| `packages/brand/assets/png/lockup-on-dark.png`  | Mark and "EHLO Guild" in paper, for dark grounds |

`just raster` renders the PNGs and the favicon set (macOS with Chrome and
Pillow); rerun it after any change to the mark.

## Lockup

The mark, a gap of a quarter of its width, and the name in Bricolage Grotesque
weight 800: "EHLO Guild" for the organization, the project name for a project.
A project never gets its own logo; its identity is its
[stamp](../../components/stamp/).

## Never

- Recolor the face or the bars, or remove the perforations.
- Put a wordmark inside the stamp, rotate it, or stamp a postmark over it.
- Use it under 16px or with less than 4 units of clear space.
