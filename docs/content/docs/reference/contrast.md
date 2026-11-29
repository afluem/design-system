---

title: "Contrast"
weight: 2
description: "Every color pair the build checks, with its WCAG and APCA floors and results in each theme and layer."
---

The token build computes the WCAG 2 contrast ratio and the APCA lightness
contrast (Lc) of each pair in `packages/tokens/src/contrast.json`, in both
themes, in the brand layer and in the console layer, and stops when one is
under its floor: 4.5:1 for text and 3:1 for marks and control borders, plus
Lc 75 for `ink`, Lc 58 for `ink-muted` and Lc 55 for `airmail-text` on every
ground. APCA scores light text on dark grounds differently from dark text on
light grounds, which the WCAG 2 ratio does not.

## Brand

{{< contrast >}}

## Console

{{< contrast layer="console" >}}
