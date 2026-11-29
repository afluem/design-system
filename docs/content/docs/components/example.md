---

title: "Example"
weight: 11
description: "The frame that shows a live component and its HTML on a docs page."
---

Every component page on this site uses `example`: it renders the inner HTML
inside a dashed frame and prints the HTML below it, so the example and its
source cannot disagree.

```text
{{</* example */>}}
<span class="eg-eyebrow">Guides</span>
{{</* /example */>}}
```

`source="false"` hides the HTML; `label` names the frame for assistive
technology.
