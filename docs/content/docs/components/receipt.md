---

title: "Session receipt"
weight: 4
description: "The signature component: an SMTP exchange printed like a counter receipt."
---

Every tool prints its exchange the way a post office counter prints a receipt.

{{< receipt target="smtp.example.com:587" >}}
<span class="eg-c">C:</span> connect 203.0.113.25:587 <span class="eg-dim">24.1ms</span>
<span class="eg-s">S:</span> 220 smtp.example.com ESMTP ready <span class="eg-dim">18.4ms</span>
<span class="eg-c">C:</span> EHLO probe.example.net
<span class="eg-s">S:</span> 250 smtp.example.com, 3 extensions <span class="eg-dim">12.0ms</span>
<span class="eg-c">C:</span> STARTTLS
<span class="eg-s">S:</span> 220 2.0.0 Ready to start TLS <span class="eg-dim">5.3ms</span>
certificate <span class="eg-ok">trusted</span>, expires 2026-12-28
<span class="eg-warn">extensions_changed_after_tls</span>
<span class="eg-c">C:</span> QUIT
<span class="eg-s">S:</span> 221 2.0.0 Bye <span class="eg-dim">2.0ms</span>
\------
131.4ms
{{< /receipt >}}

## Shortcode

```text
{{</* receipt target="smtp.example.com:587" */>}}
<span class="eg-c">C:</span> EHLO probe.example.net
<span class="eg-s">S:</span> 250 smtp.example.com     <span class="eg-dim">12.0ms</span>
{{</* /receipt */>}}
```

| Class     | For                                      |
| --------- | ---------------------------------------- |
| `eg-c`    | The `C:` prefix: what the tool sent      |
| `eg-s`    | The `S:` prefix: what the server replied |
| `eg-dim`  | Timings and secondary facts              |
| `eg-ok`   | A check word that passed                 |
| `eg-warn` | A finding to review                      |
| `eg-fail` | A failure                                |

## Rules

- Timings in a right-aligned column; the total under a dashed rule. A stage
  that never ran is absent, not zero.
- Reply codes are not colored; the rubber stamp or status word next to the
  receipt carries the verdict.
- The header target keeps its case: `smtp.example.com:587`, never uppercased.
- On a terminal, tools print the same layout without the header and the tear,
  in color only when stdout is a TTY and `NO_COLOR` is unset.
