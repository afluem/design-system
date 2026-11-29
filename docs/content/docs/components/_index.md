---

title: "Components"
weight: 4
description: "Every component, its classes, and when to use it. Plain CSS on the tokens, in packages/ui/src/components.css."
---

Every component is plain CSS on the `--eg-*` variables, with the `eg-` prefix,
in `packages/ui/src/components.css`. Hugo sites get them, and shortcodes for
most of them, from the [kit](../surfaces/docs-sites/).

| Object       | Stands for          | Page                          |
| ------------ | ------------------- | ----------------------------- |
| Stamp        | A tool              | [Stamp](stamp/)               |
| Postmark     | A date and a result | [Postmark](postmark/)         |
| Rubber stamp | A verdict           | [Rubber stamp](rubber-stamp/) |
| Receipt      | A session           | [Session receipt](receipt/)   |
| Envelope     | One target          | [Envelope](envelope/)         |

The rest support them: [Buttons and links](buttons/),
[Status](status/), [Eyebrow and airmail band](eyebrow-and-airmail/),
[Install line](install-line/), [Note and keys](note-and-keys/) and
[Example](example/).

The self-hosted platform runs on the [console kit](console/): fields,
choices, tables, metrics, DNS records, the message timeline, alerts, dialogs,
the command menu and the app shell, under `data-layer="console"`.
