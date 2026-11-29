---

title: "Buttons and links"
weight: 6
description: "One button class for both layers: stamped on the counter in day shift, a hairline at night and on the console. Airmail links."
---

{{< example >}}
<button class="eg-button eg-button--primary" type="button">Run a probe</button>
<button class="eg-button" type="button">Copy command</button>
<button class="eg-button eg-button--sm" type="button">Copy</button>
<a class="eg-link" href="#">Read the quickstart</a>
{{< /example >}}

| Class                | Use                                                      |
| -------------------- | -------------------------------------------------------- |
| `eg-button`          | Secondary: raised fill with the `shadow-edge` edge       |
| `eg-button--primary` | The one primary action of a view, airmail fill           |
| `eg-button--ghost`   | Low-emphasis actions in toolbars and dialogs             |
| `eg-button--danger`  | Destructive actions, inside a confirming dialog          |
| `eg-button--sm`      | 32px on the counter, 28px on the console                 |
| `eg-button--lg`      | 40px on the console; the counter default is already 40px |
| `eg-button--icon`    | A square icon button; it needs an `aria-label`           |
| `eg-spinner`         | Inside a button with `aria-busy="true"` while it works   |
| `eg-link`            | A link outside prose, in `airmail-text`, underlined      |

- Labels are verbs first: "Run a probe", "Send test message". No "Click here".
- The edge and the drop come from tokens. On the counter in day shift a button
  has a 2px ink edge and a 3px hard shadow, and moves 3px when pressed. At
  night the edge is a 1px hairline and nothing moves. Under
  `data-layer="console"` the edge is a hairline with a soft shadow in day
  shift, the height is 32px and the radius 6px.
- `data-state="hover"`, `"active"` or `"focus"` forces a state for reviews;
  `disabled` or `aria-disabled="true"` fades the button to 45%.
