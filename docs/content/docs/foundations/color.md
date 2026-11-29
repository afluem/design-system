---

title: "Color"
weight: 4
description: "Envelope paper, letterpress ink, airmail blue, and status colors that follow SMTP reply classes."
---

Day shift (light) is the first theme: envelope paper and letterpress ink.
Night shift (dark) is the sorting office after hours. `just check` fails when
a text pair drops under 4.5:1 or a mark under 3:1 in either theme, in the
brand layer and in the [console layer](../layers/); the
[contrast table](../../reference/contrast/) lists every checked pair.

## Grounds and ink

| Token            | Use                                                         |
| ---------------- | ----------------------------------------------------------- |
| `surface`        | The page                                                    |
| `surface-raised` | Cards, envelopes, receipts, inputs                          |
| `surface-sunken` | Code blocks, table headers, the docs sidebar                |
| `ink`            | Text, the borders of stamps, envelopes and buttons          |
| `ink-muted`      | Metadata, timings, table headers; the lightest text allowed |

## Brand

- `airmail` is the guild blue: primary buttons, the mark's face, the airmail
  stripe. `airmail-text` is for links and the one highlighted phrase of a
  headline.
- `vermilion` appears only in the airmail stripe and the reply bar, always next
  to blue. Alone it reads as an error.
- `kraft` is parcel paper: the eyebrow chip and the rule of a note.
- `cancel` is postmark ink.

{{< example source="false" label="Airmail band, eyebrow and primary button" >}}
<div class="eg-airmail" style="flex: 1 1 100%"></div>
<span class="eg-eyebrow">Components</span>
<a class="eg-button eg-button--primary" href="#">Run a probe</a>
<a class="eg-link" href="#">Read the quickstart</a>
{{< /example >}}

## Status

Status follows the SMTP reply class and always carries an icon and a word.
Airmail blue never means success; vermilion never means failure.

{{< example source="false" label="Status colors" >}}
{{< status status="ok" >}} {{< status status="warn" >}} {{< status status="fail" >}} {{< status status="unknown" >}}
{{< /example >}}

| Token     | Class | Rubber stamp | Use                                         |
| --------- | ----- | ------------ | ------------------------------------------- |
| `ok`      | 2xx   | Delivered    | A reply that succeeded, a check that passed |
| `warn`    | 4xx   | Deferred     | A transient failure, a finding to review    |
| `fail`    | 5xx   | Returned     | A permanent failure, a check that failed    |
| `unknown` | none  | Unsorted     | A stage that never ran                      |

Every color with its values: [Tokens](../../reference/tokens/#color).
