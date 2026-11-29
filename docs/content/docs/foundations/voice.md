---

title: "Voice and copy"
weight: 2
description: "How EHLO Guild writes: exact about hosts, ports and codes, with dry humor on the counter and none in the logbook."
---

EHLO Guild writes like a good postmaster: exact about hosts, ports, codes and
dates, with dry humor on the counter and none in the logbook.

## Where wit is allowed

Home pages and section openers may use postal wordplay that is also true. One
line of wit per block at most.

| Context | Write                                                              | Avoid                        |
| ------- | ------------------------------------------------------------------ | ---------------------------- |
| Hero    | Run your own post office.                                          | The ultimate email platform! |
| Section | Return to sender, with the reason.                                 | Smart error insights         |
| Failure | connect timed out after 10s on port 25; outbound 25 may be blocked | Oops! Something went wrong   |
| Status  | Delivered 250, Deferred 451, Returned 550, Unsorted                | Healthy, Degraded, Dead      |
| Empty   | No mail in this tray yet.                                          | Nothing to see here!         |

Documentation, CLI output, errors and JSON never use wordplay.

## Rules

- Lead with the object and the observation; name the reply code and the stage:
  "The greeting was 554 after 18ms".
- Sentence case for titles, buttons and navigation. Uppercase only for the
  eyebrow, stamp captions, rubber stamps and postmark lettering.
- The organization is "EHLO Guild"; the GitHub owner and package scope are
  `ehloguild`; project names are lowercase as written: smtpcheck.
- SMTP commands are uppercase: EHLO, STARTTLS, AUTH.
- Dates in ISO 8601 in output and docs (`2026-12-28 09:00 UTC`); postmarks
  print `28 NOV` over `2026`.
- Examples use reserved names only: `example.com`, `example.net`,
  `example.org`, `203.0.113.0/24`, `2001:db8::/32`. Secrets are named by environment variable.
- No exclamation marks, no emoji, no marketing adjectives.
