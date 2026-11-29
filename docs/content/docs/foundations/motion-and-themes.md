---

title: "Motion and themes"
weight: 7
description: "What moves, what never moves, and how day shift and night shift switch."
---

## Motion

- Hover changes fills and colors in 120ms (`duration-fast`) with `ease-out`.
- On the counter in day shift, a pressed button moves 3px down and right
  (`offset-press`) and loses its shadow, like a stamp pressed onto paper. At
  night and on the console nothing moves.
- Switches and opening layers use 160ms (`duration-base`). Nothing slides in
  the console.
- Stamps, postmarks and rubber stamps never animate in docs. On a home page a
  postmark may land once, never loop.
- Under `prefers-reduced-motion: reduce` every duration token is 0s.

## Themes

- Pages built on `tokens.css` are light by default and dark under
  `prefers-color-scheme: dark`. `data-theme="light"` or `"dark"` on any element
  forces a theme for its subtree.
- Docs sites switch with Hextra's `.dark` class; `hextra.css` binds the same
  tokens to it.
- `data-layer="console"` switches a subtree to the console layer and combines
  with either theme; see [Layers](../layers/).
- Stamp inks keep one value in both themes, because printed ink does not
  change with the light.

{{< example source="false" label="The same rubber stamp in day shift and night shift" >}}
<div data-theme="light" style="flex: 1 1 280px; padding: 16px; background: var(--eg-color-surface); border-radius: 6px">{{< rubber status="warn" word="Deferred" code="451" >}}</div>
<div data-theme="dark" style="flex: 1 1 280px; padding: 16px; background: var(--eg-color-surface); border-radius: 6px">{{< rubber status="warn" word="Deferred" code="451" >}}</div>
{{< /example >}}
