---

title: "Status"
weight: 7
description: "An icon and a word on a soft ground, for tables and lists."
---

{{< example >}}
{{< status status="ok" >}}
{{< status status="warn" >}}
{{< status status="fail" >}}
{{< status status="unknown" >}}
{{< /example >}}

```text
{{</* status status="warn" word="Deferred" */>}}
```

`status` is `ok`, `warn`, `fail` or `unknown`; `word` overrides Ok, Warn,
Fail and Unknown. The icon is always present.
