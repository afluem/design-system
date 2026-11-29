---

title: "Typography"
weight: 5
description: "Bricolage Grotesque for display, IBM Plex Sans for reading, IBM Plex Mono for what machines read and write."
---

Three families, all OFL 1.1 on Google Fonts:

| Family              | Variable                   | For                                                                       |
| ------------------- | -------------------------- | ------------------------------------------------------------------------- |
| Bricolage Grotesque | `--eg-font-family-display` | Display lines, docs h1, stamp values and names, rubber stamps, the lockup |
| IBM Plex Sans       | `--eg-font-family-sans`    | Prose and UI                                                              |
| IBM Plex Mono       | `--eg-font-family-mono`    | Commands, transcripts, codes, hosts, ports, numbers, postal labels        |

<p style="font: 800 52px/54px var(--eg-font-family-display); letter-spacing: -0.03em; margin: 2rem 0 0">Return to sender</p>
<p style="font: 400 18px/30px var(--eg-font-family-sans); color: var(--eg-color-ink-muted)">smtpcheck turns one SMTP session into structured evidence.</p>
<p style="font: 400 13.5px/22px var(--eg-font-family-mono)">S: 250-smtp.example.com SIZE 35882577 PIPELINING</p>

## Scales

| Scale     | Styles (size/line height)                                                                 |
| --------- | ----------------------------------------------------------------------------------------- |
| Marketing | `display-xl` 76/72, `display-l` 52/54, `display-m` 34/38, `lead` 18/30, `eyebrow` 11.5/16 |
| Docs      | `doc-title` 32/40, `doc-h2` 22/30, `doc-h3` 17/26, `doc-body` 16/28, `doc-small` 14/22    |
| Console   | `page-title` 20/28, `heading` 14/20, `body` 13.5/20, `label` 13/18, `caption` 12.5/18     |
| Data      | `code` 13.5/22, `data` 13/20, `data-s` 11/16                                              |

Weights and tracking per style: [Tokens](../../reference/tokens/#text).

## Rules

- Display weights are 700 and 800; text weights are 400 to 600.
- Bricolage Grotesque speaks on public pages and in the lockup only; the
  console runs on IBM Plex Sans and Mono.
- A display line may set one phrase in `airmail-text`.
- Mono always uses tabular figures; numeric columns align right.
