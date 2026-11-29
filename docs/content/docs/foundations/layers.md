---

title: "Layers"
weight: 9
description: "The counter and the sorting floor: one token set for public pages and for the self-hosted console."
---

One token set serves two layers. The counter is what the public sees: home
pages, documentation sites, READMEs, share images and CLI output. The sorting
floor is the self-hosted platform UI where operators work all day with
messages, queues, domains, logs and settings.

```html
<body data-layer="console">
```

`data-layer="console"` on the app root, or on any subtree, switches the
sorting floor on. It combines with `data-theme` on the same element, above it
or below it, and with Hextra's `.dark` class in docs sites.

## What changes

The console overrides grounds, lines and ink only; tokens that reference them
follow. The [console table](../../reference/tokens/#console-layer) lists every
value.

| Token            | Counter, light / dark | Console, light / dark |
| ---------------- | --------------------- | --------------------- |
| `surface`        | `#f3ede0` / `#111521` | `#ffffff` / `#0f1116` |
| `surface-sunken` | `#e9e1cf` / `#0c0f18` | `#f6f6f4` / `#0a0b0f` |
| `ink`            | `#1c1914` / `#f1ead9` | `#1a1917` / `#ededef` |

It keeps `airmail`, `airmail-text`, `focus`, the status colors and their soft
grounds, `danger`, the stamp inks, the type families, spacing and radii. A
component written against `--eg-color-surface` works in both layers without a
variant.

## Rules on the sorting floor

- No airmail band, stamps, postmarks or envelopes.
- The session receipt stays as the timeline of one message or session. The
  rubber stamp appears once, on the verdict of one message; lists and tables
  use [status](../../components/status/).
- No hard offset shadow and no press shift: controls and cards carry a `line`
  or `control-border` hairline, and only floating layers cast `shadow-lg`.
- IBM Plex Sans on the UI scale, IBM Plex Mono for every address, host, id,
  code and timing. Bricolage Grotesque appears only in the lockup.
- Copy follows the documentation voice: no wordplay.

## What the build checks

The token build fails when a layer file names a token its theme file does not
define, when the two layer files hold different tokens, or when a pair falls
under its floor in any layer and theme. The [contrast
table](../../reference/contrast/#console) lists the console pairs.
