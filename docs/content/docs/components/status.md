---

title: "Status"
weight: 7
description: "An icon and a word on a soft ground with a hairline, plus dots, tags and counts, for tables and lists."
---

{{< example >}}
{{< status status="ok" >}}
{{< status status="warn" >}}
{{< status status="fail" >}}
{{< status status="unknown" >}}
{{< status status="info" >}}
{{< /example >}}

```text
{{</* status status="warn" word="Deferred" */>}}
```

`status` is `ok`, `warn`, `fail`, `unknown` or `info`; `word` overrides Ok,
Warn, Fail, Unknown and Pending. The icon is always present. `info` is for a
state in progress, such as Queued or Pending, never for success.

{{< example label="Dots, tags and counts" >}}
<span class="eg-dot eg-dot--ok">Listening</span>
<span class="eg-dot eg-dot--warn">Degraded</span>
<span class="eg-dot eg-dot--fail">Down</span>
<span class="eg-dot">Not checked</span>
<span class="eg-tag">TLS 1.3</span>
<span class="eg-count">214</span>
{{< /example >}}

- `eg-dot` is a 7px dot in the status `-solid` color and a word, where a badge
  does not fit, such as the instance health list.
- `eg-tag` is a neutral mono label for a fact that is not a verdict.
- `eg-count` is a mono number pill beside a navigation item or a tab.
