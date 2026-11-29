---

title: "Color"
weight: 4
description: "One warm ink day and night, airmail blue as the only brand color in the interface, and status colors that follow SMTP reply classes."
---

Day shift (light) is envelope paper and letterpress ink. Night shift (dark) is
the same ink on warm charcoal: grounds, lines and text share hue 85 in both
themes, so night is never navy. The values were generated in OKLCH and
`just check` fails when a pair drops under its floor in either theme, in the
brand layer and in the [console layer](../layers/): WCAG 2 4.5:1 for text and
3:1 for marks, plus APCA Lc 75 for body text, Lc 58 for secondary text and
Lc 55 for links on every ground. The [contrast table](../../reference/contrast/)
lists every checked pair.

## Grounds, lines and ink

| Token             | Use                                                                  |
| ----------------- | -------------------------------------------------------------------- |
| `surface-sunken`  | The tray: code, table headers, keycaps, sidebars, the console window |
| `surface`         | The page                                                             |
| `surface-raised`  | Cards, envelopes, receipts, inputs                                   |
| `surface-overlay` | Menus, dialogs, toasts, the command menu                             |
| `surface-hover`   | Hover fill                                                           |
| `surface-active`  | Pressed and selected fill; the eyebrow chip                          |
| `line`            | Hairlines between rows and around cards                              |
| `line-strong`     | Grouping dividers, tear lines, secondary button edges                |
| `control-border`  | Inputs, checkboxes and radios, 3:1 or more                           |
| `ink`             | Text and icons                                                       |
| `ink-muted`       | Metadata, timings, column headers; the lightest text allowed         |

In dark, a higher ground is lighter: sunken, page, raised and overlay step up
in lightness instead of casting shadows.

## Airmail

Airmail blue is the only brand color in the interface. It stays a deep fill in
both themes; only its text color lightens at night.

| Token                            | Use                                                        |
| -------------------------------- | ---------------------------------------------------------- |
| `airmail`                        | Primary buttons, checked controls, the selected row rule   |
| `airmail-hover`, `airmail-press` | Primary button states                                      |
| `on-airmail`                     | Text on the three fills above                              |
| `airmail-text`                   | Links, the `C:` prefix, selected nav icons, the focus ring |
| `airmail-soft`, `airmail-line`   | Selected rows, the focus halo, info badges and alerts      |

{{< example source="false" label="Airmail band, eyebrow and primary button" >}}
<div class="eg-airmail" style="flex: 1 1 100%"></div>
<span class="eg-eyebrow">Components</span>
<a class="eg-button eg-button--primary" href="#">Run a probe</a>
<a class="eg-link" href="#">Read the quickstart</a>
{{< /example >}}

Vermilion and kraft are printed inks: they color the airmail band, the mark
and stamp faces, and never a control, a text or a status.

## Status

Status follows the SMTP reply class and always carries an icon and a word.
Each status has four steps: text, `-soft` ground, `-line` border and `-solid`
for dots and chart series. Airmail blue never means success.

{{< example source="false" label="Status colors" >}}
{{< status status="ok" >}} {{< status status="warn" >}} {{< status status="fail" >}} {{< status status="unknown" >}} {{< status status="info" >}}
{{< /example >}}

| Token     | Class | Rubber stamp | Use                                         |
| --------- | ----- | ------------ | ------------------------------------------- |
| `ok`      | 2xx   | Delivered    | A reply that succeeded, a check that passed |
| `warn`    | 4xx   | Deferred     | A transient failure, a finding to review    |
| `fail`    | 5xx   | Returned     | A permanent failure, a check that failed    |
| `unknown` | none  | Unsorted     | A stage that never ran                      |

Every color with its values: [Tokens](../../reference/tokens/#color).
