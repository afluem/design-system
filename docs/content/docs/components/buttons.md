---

title: "Buttons and links"
weight: 6
description: "Ink-bordered buttons with a hard shadow that press onto the page, and airmail links."
---

{{< example >}}
<button class="eg-button eg-button--primary" type="button">Run a probe</button>
<button class="eg-button" type="button">Copy command</button>
<button class="eg-button eg-button--sm" type="button">Copy</button>
<a class="eg-link" href="#">Read the quickstart</a>
{{< /example >}}

| Class                | Use                                                 |
| -------------------- | --------------------------------------------------- |
| `eg-button`          | Secondary: paper fill, ink border, hard shadow      |
| `eg-button--primary` | The one primary action of a view, airmail fill      |
| `eg-button--sm`      | 32px height for toolbars and code headers           |
| `eg-link`            | A link outside prose, in `airmail-text`, underlined |

- Labels are verbs first: "Run a probe", "Copy command". No "Click here".
- Pressed, a button moves 3px down and right and loses its shadow.
