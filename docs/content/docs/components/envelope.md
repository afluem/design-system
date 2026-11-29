---

title: "Envelope"
weight: 5
description: "One target: who sent, where to, how, and the verdict."
---

An envelope holds the result for one target: an address list, the stamp and
postmark in the corner when there is a tool to show, and the verdict.

{{< example >}}
<div class="eg-envelope">
  <dl class="eg-address">
    <dt>To</dt><dd>mx.example.com:25</dd>
    <dt>Stage</dt><dd>connect</dd>
    <dt>Reason</dt><dd>timed out after 10s; outbound 25 may be blocked</dd>
  </dl>
  <span class="eg-rubber eg-rubber--fail">Returned <code>timeout</code></span>
</div>
{{< /example >}}

The airmail variant (`eg-envelope eg-envelope--airmail`) with
`eg-envelope-top`, `eg-envelope-corner`, a stamp and a postmark is the hero
object of a home page; the [home page](../../../) of this site shows it.

## Rules

- One target per envelope. Address labels: From, To, Via, Stage, Reply,
  Reason.
- The airmail edge is for the hero only.
