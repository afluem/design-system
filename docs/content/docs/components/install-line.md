---

title: "Install line"
weight: 9
description: "The one command a page asks the reader to run."
---

{{< install command="go install github.com/ehloguild/smtpcheck/cmd/smtpcheck@latest" >}}

```text
{{</* install command="go install github.com/ehloguild/smtpcheck/cmd/smtpcheck@latest" */>}}
```

- One per page, for the command the page asks the reader to run. Other
  commands are code blocks.
- The `$` prompt is drawn outside the copyable text, and the Copy button
  copies exactly the command. It reads "Copied" for 1.5 seconds; the script
  comes with the kit's head partial (`layouts/_partials/custom/head-end.html`).
- On a narrow screen the command scrolls inside the line and the button stays
  in view.
