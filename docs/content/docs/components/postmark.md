---

title: "Postmark"
weight: 2
description: "A date and a result, printed in ink over a stamp or an envelope corner."
---

A postmark says when and with what result: who on top, the result or version
at the bottom, the date in the middle. It is printed in `ink` at 80% and
rotated -9 degrees; in light it multiplies onto the paper like ink.

{{< example >}}
{{< postmark day="28 NOV" year="2026" >}}
{{< postmark top="SMTPCHECK" bottom="TLS 1.3" day="02 DEC" year="2026" >}}
{{< postmark top="EHLO GUILD" bottom="RELEASED" day="v0.4.0" year="2026" wide="true" >}}
{{< /example >}}

## Shortcode

```text
{{</* postmark top="EHLO GUILD" bottom="250 OK" day="28 NOV" year="2026" wide="true" */>}}
```

`day` and `year` are required and written out, so a build never prints a
different date. `wide="true"` adds the cancellation waves.

## Rules

- Over a stamp or an envelope corner, never alone as a badge in running text.
- Dates in the postmark format (`28 NOV` over `2026`); everywhere else ISO 8601.
