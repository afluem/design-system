---

title: "Stamp"
weight: 1
description: "A tool of the guild, with the port it speaks to as its face value."
---

A stamp lists one tool. Its face value is the port the tool speaks to, or the
one it is best known for; the caption says what that port is for.

{{< example >}}
{{< stamp port="587" caption="Submission" name="smtpcheck" >}}
{{< stamp port="25" caption="Relay" name="Specimen" face="vermilion" >}}
{{< stamp port="465" caption="Implicit TLS" name="Specimen" face="kraft" >}}
{{< stamp port="53" caption="DNS" name="Specimen" face="ink" >}}
{{< /example >}}

## Shortcode

```text
{{</* stamp port="587" caption="Submission" name="smtpcheck" face="airmail" href="https://ehloguild.github.io/smtpcheck/" */>}}
```

`port` and `name` are required. `face` is `airmail` (default), `vermilion`,
`kraft` or `ink`. `size="lg"` draws the hero stamp of a home page. With `href`
the stamp is a link.

## Rules

- Stamps belong on home pages, share images and the project list. Not in docs
  pages.
- One stamp per tool. Specimen faces in examples say "Specimen".
- Lettering on the kraft face uses `on-stamp-kraft`; every other face uses
  `stamp-paper`.
