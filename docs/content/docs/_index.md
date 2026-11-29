---

title: "Introduction"
weight: 1
description: "What Pigeonhole is, what it covers, and where its rules and values live."
---

Pigeonhole is the design system of EHLO Guild, the open source guild that
builds infrastructure and developer tools for people who send their own email.
It treats the guild as a sorting office: every tool is a stamp, every session
gets a receipt, every result gets a rubber stamp, printed in letterpress ink
on envelope paper.

{{< example source="false" label="Pigeonhole at a glance" >}}
{{< stamp port="587" caption="Submission" name="smtpcheck" >}}
{{< postmark day="28 NOV" year="2026" >}}
{{< rubber status="ok" word="Delivered" code="250" >}}
{{< rubber status="fail" word="Returned" code="550" >}}
{{< /example >}}

## What it covers

- Project home pages and this kind of documentation site, built with Hugo and
  the Hextra theme.
- READMEs on GitHub, where no CSS or web font loads.
- CLI output and the dashboards the tools render.
- The self-hosted platform console, through the [console layer](foundations/layers/).

## Where things live

| Part       | Source                            | Shown in                                  |
| ---------- | --------------------------------- | ----------------------------------------- |
| Rules      | `design.md`                       | These pages, which add examples           |
| Values     | `packages/tokens/src` (DTCG JSON) | [Tokens](reference/tokens/)               |
| Mark       | `packages/brand/src/geometry.mjs` | [Logo](foundations/logo/)                 |
| Components | `packages/ui/src/components.css`  | [Components](components/), `just preview` |
| Hugo kit   | `templates/hugo`                  | [Docs sites](surfaces/docs-sites/)        |

When this site and `design.md` disagree, `design.md` is right and both are
fixed in the same change. When `design.md` and the code disagree, the code is
right.
