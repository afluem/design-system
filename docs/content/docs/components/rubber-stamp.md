---

title: "Rubber stamp"
weight: 3
description: "The verdict of one session or check, with its reply code."
---

The rubber stamp gives the verdict of one session, check or delivery: the word
and the reply code, double ruled, rotated -4 degrees.

{{< example >}}
{{< rubber status="ok" word="Delivered" code="250" >}}
{{< rubber status="warn" word="Deferred" code="451" >}}
{{< rubber status="fail" word="Returned" code="550" >}}
{{< rubber status="unknown" word="Unsorted" >}}
{{< /example >}}

## Shortcode

```text
{{</* rubber status="fail" word="Returned" code="550" */>}}
```

`status` is `ok`, `warn`, `fail` or `unknown`; any other value stops the build.
`word` defaults to the fixed word of the status. `code` is optional.

## Rules

- One per result, never decoration.
- The words are fixed: Delivered (2xx), Deferred (4xx), Returned (5xx),
  Unsorted (no result). A failure without a reply code names what happened
  instead: `Returned` with code `timeout`.
- Where a rubber stamp is too loud, in a table row, use [Status](../status/).
