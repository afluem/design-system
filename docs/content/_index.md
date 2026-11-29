---

title: "EHLO Guild design system"
layout: hextra-home
description: "The EHLO Guild design system. Every tool a stamp, every session a receipt, every result a rubber stamp."
---

<section class="eg-hero not-prose">
<div>
<span class="eg-eyebrow">EHLO Guild design system</span>
<h1 class="eg-display">Every tool a stamp.<br><em>Every session a receipt.</em></h1>
<p class="eg-lead">The EHLO Guild design system is how the guild looks and reads: tokens, a stamp mark, postal components and a Hugo kit for every project's docs.</p>
<div class="eg-actions">
<a class="eg-button eg-button--primary" href="docs/getting-started/">Get started</a>
<a class="eg-button" href="docs/components/">Browse components</a>
</div>
{{< install command="just docs" >}}
</div>
<div class="eg-hero-object">
{{< stamp port="587" caption="Submission" name="smtpcheck" size="lg" href="https://ehloguild.github.io/smtpcheck/" >}}
{{< postmark top="EHLO GUILD" bottom="RELEASED" day="28 NOV" year="2026" wide="true" >}}
</div>
</section>

<div class="hx:mt-16"></div>

{{< hextra/feature-grid >}}
{{< hextra/feature-card title="Foundations" subtitle="Principles, voice, the stamp mark, one warm ink day and night, airmail blue, three typefaces, layout, layers and themes." link="docs/foundations/" >}}
{{< hextra/feature-card title="Components" subtitle="Stamps, postmarks, rubber stamps, session receipts, envelopes, buttons and notes, as plain CSS on the tokens." link="docs/components/" >}}
{{< hextra/feature-card title="Console kit" subtitle="The self-hosted console, live: buttons in every state, fields, tables, DNS records, the message timeline and the command menu." link="docs/components/console/" >}}
{{< hextra/feature-card title="Console overview" subtitle="A whole console screen built only from the kit, to click through in day shift and night shift." link="docs/showcase/console/" >}}
{{< hextra/feature-card title="Docs sites" subtitle="One command puts the theme, shortcodes, fonts and mark into a Hugo + Hextra site." link="docs/surfaces/docs-sites/" >}}
{{< hextra/feature-card title="READMEs" subtitle="The order, the mark and the voice every EHLO Guild repository starts from." link="docs/surfaces/readmes/" >}}
{{< hextra/feature-card title="Tokens" subtitle="Every --eg-* variable with its light and dark value and what it is for, generated from the build." link="docs/reference/tokens/" >}}
{{< hextra/feature-card title="For agents" subtitle="design.md, llms.txt and a Markdown version of every page." link="docs/surfaces/agents/" >}}
{{< /hextra/feature-grid >}}
