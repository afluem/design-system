---

title: "Shortcodes"
weight: 3
description: "The Hugo shortcodes the kit installs, with their parameters."
---

| Shortcode  | Parameters                                                           | Page                                             |
| ---------- | -------------------------------------------------------------------- | ------------------------------------------------ |
| `install`  | `command` (required)                                                 | [Install line](../../components/install-line/)   |
| `receipt`  | `target` (required), `title` (default "Session receipt"); inner HTML | [Session receipt](../../components/receipt/)     |
| `rubber`   | `status`, `word` (default from `status`), `code`                     | [Rubber stamp](../../components/rubber-stamp/)   |
| `status`   | `status` (`ok`, `warn`, `fail`, `unknown`, `info`), `word`           | [Status](../../components/status/)               |
| `stamp`    | `port`, `name` (required), `caption`, `face`, `size`, `href`         | [Stamp](../../components/stamp/)                 |
| `postmark` | `day`, `year` (required), `top`, `bottom`, `wide`                    | [Postmark](../../components/postmark/)           |
| `note`     | `label`; inner Markdown                                              | [Note and keys](../../components/note-and-keys/) |
| `example`  | `source`, `label`; inner HTML                                        | [Example](../../components/example/)             |

A required parameter that is missing stops the build with the file and line.
