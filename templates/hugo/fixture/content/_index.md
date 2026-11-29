---
title: "Hugo kit fixture"
---

Every shortcode the kit installs, built by `just check` to prove the kit
renders in a Hugo + Hextra site. Not published.

{{< install command="go install github.com/ehloguild/smtpcheck/cmd/smtpcheck@latest" >}}

{{< example label="Stamps and postmarks" >}}
{{< stamp port="587" caption="Submission" name="smtpcheck" >}}
{{< stamp port="25" caption="Relay" name="Specimen" face="vermilion" size="lg" href="https://example.com/" >}}
{{< postmark day="29 NOV" year="2026" >}}
{{< postmark top="EHLO GUILD" bottom="RELEASED" day="29 NOV" year="2026" wide="true" >}}
{{< /example >}}

{{< receipt target="smtp.example.com:587" >}}
<span class="eg-c">C:</span> EHLO probe.example.net
<span class="eg-s">S:</span> 250 smtp.example.com, 3 extensions <span class="eg-dim">12.0ms</span>
{{< /receipt >}}

{{< example source="false" label="Verdicts and status" >}}
{{< rubber status="ok" code="250" >}}
{{< rubber status="unknown" >}}
{{< status status="ok" >}} {{< status status="warn" word="Deferred" >}} {{< status status="fail" >}} {{< status status="unknown" >}} {{< status status="info" >}}
{{< /example >}}

{{< note label="Note" >}}
A connect timeout on port 25 usually means outbound 25 is blocked.
{{< /note >}}
