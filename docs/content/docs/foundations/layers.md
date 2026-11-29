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

The console keeps hue 85 and drops the chroma to almost zero. It overrides the
grounds, lines and ink, the button shadows and the press offset; tokens that
reference them follow. The [console table](../../reference/tokens/#console-layer)
lists every value.

| Token            | Counter, light / dark | Console, light / dark |
| ---------------- | --------------------- | --------------------- |
| `surface`        | `#f6efe1` / `#141310` | `#ffffff` / `#11100f` |
| `surface-sunken` | `#efe7d8` / `#0d0c09` | `#f7f6f3` / `#0b0a08` |
| `ink`            | `#1d1a14` / `#eee9df` | `#1a1814` / `#edebe7` |

It keeps airmail, the status colors, `danger`, the printed inks, the type
families, spacing and radii. A component written against
`--eg-color-surface` works in both layers without a variant. Buttons under
`data-layer="console"` take the console height (32px), radius (6px) and
weight (500).

## Rules on the sorting floor

- No airmail band, stamps, postmarks or envelopes.
- The session receipt becomes the [timeline](../../components/console/#timeline)
  of one message. The rubber stamp appears once, on the verdict of one
  message; lists and tables use [status](../../components/status/).
- No hard offset shadow and no press shift: controls carry a hairline, and
  only floating layers cast `shadow-lg`.
- IBM Plex Sans on the console scale, IBM Plex Mono for every address, host,
  id, code and timing. Bricolage Grotesque appears only in the lockup.
- The sidebar names the instance, not a tenant, and shows its health: listener
  ports, queue, disk and version.
- Copy follows the documentation voice: no wordplay.

## What the build checks

The token build fails when a layer file names a token its theme file does not
define, when the two layer files hold different tokens, or when a pair falls
under its WCAG or APCA floor in any layer and theme. The [contrast
table](../../reference/contrast/#console) lists the console pairs.
