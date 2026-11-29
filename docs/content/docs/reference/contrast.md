---

title: "Contrast"
weight: 2
description: "Every color pair the build checks, with its floor and its ratio in each theme."
---

The token build computes the WCAG 2 contrast ratio of each pair in
`packages/tokens/src/contrast.json` in both themes, in the brand layer and in
the console layer, and stops when one is under its floor: 4.5:1 for text, 3:1
for marks and control borders.

## Brand

{{< contrast >}}

## Console

{{< contrast layer="console" >}}
