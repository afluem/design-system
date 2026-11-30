# Afluem design system

Afluem is the open email platform built for a world where people and AI agents work together.

From the first idea to the final delivery, Afluem brings email creation, automation, validation, and infrastructure into one connected experience.

Agents can build journeys, draft messages, and prepare campaigns. People decide what goes out. Your infrastructure handles the delivery.

Every message is accountable. Every decision is visible. Every part of the journey remains under your control.

Because email is an open protocol, and the tools we use to send it should reflect that.

The design system treats the platform as a sorting office: every tool is a stamp, every session gets a receipt, every result gets a rubber stamp, printed in one warm ink on envelope paper by day and on warm charcoal by night. The repository is `afluem/design-system` on GitHub.

The system covers project home pages, documentation sites, READMEs, share images, CLI output, and the console of the self-hosted platform. It is light-first (day shift); the dark theme (night shift) is designed to the same standard and ships beside it.

The Storybook in `storybook/` is the living reference: foundations, every component with its states and controls, and whole console screens, in both themes and at both scales. It is published to GitHub Pages at https://afluem.github.io/design-system/; `just storybook` serves it locally.

## Principles

- Postal objects carry meaning, never decoration. A stamp is a tool, a rubber stamp is a verdict, a receipt is a session, an envelope is one target. If an object does not stand for one of those, it is not drawn.
- The post office and SMTP share a vocabulary: envelope, relay, deferred, returned to sender, postmaster. The identity uses only metaphors the protocol already uses.
- One temperature. Grounds, lines and ink share hue 85 in every theme: envelope paper by day, warm charcoal by night, never navy.
- Airmail is the only brand color in the interface: primary actions, links, focus and selection. Vermilion and kraft are printed inks on stamps and the airmail band.
- One paper everywhere. The console, the docs and the home pages share grounds, ink, buttons and the session receipt; the console differs in scale only (Scales). Buttons keep the hard offset shadow and press down onto the page in day shift; at night they carry a hairline and nothing moves. Only floating layers cast a soft shadow. No gradients other than stripe and perforation patterns, no glass, no glow, no noise or paper textures.
- Evidence first, wit second. Home pages may be playful; documentation, CLI output and errors are exact and never joke.
- Code is the source of truth. Tokens live in `packages/tokens/src` as DTCG JSON, the mark geometry in `packages/brand/src/geometry.mjs`, the components in `packages/ui/src/components.css`. When this document and the code disagree, the code is right and this document is fixed in the same change.

## Voice and copy

Afluem writes like a good postmaster: exact about hosts, ports, codes and dates, with dry humor on the counter and none in the logbook.

- Home pages and section openers may use postal wordplay that is also true: "Run your own post office.", "Return to sender, with the reason.", "No middleman, no stamps required." One line of wit per block at most.
- Documentation, CLI output, errors and JSON never use wordplay. Lead with the object and the observation: "connect timed out after 10s on port 25; outbound 25 may be blocked on this network".
- Name the reply code and the stage: "The greeting was 554 after 18ms".
- Sentence case for titles, buttons and navigation. Uppercase only for the eyebrow, the stamp issuer and captions, and rubber stamps.
- Names: the product is "Afluem", capitalized in prose and lowercase in the wordmark (`afluem`); the package scope is `@afluem`; the GitHub owner is `afluem`, and the open tools smtpcheck and bounce stay under `ehloguild`; tool names are lowercase as written, also at the start of a sentence: smtpcheck.
- SMTP commands and extensions are uppercase (EHLO, STARTTLS, AUTH). In prose they are plain text, in commands and output they are code.
- Status words: Delivered (2xx), Deferred (4xx), Returned (5xx), Unsorted (no result) on rubber stamps; Ok, Warn, Fail, Unknown in tables and lists.
- Dates in ISO 8601 in output and docs (`2026-12-28 09:00 UTC`).
- Examples use reserved names and addresses only: `example.com`, `example.net`, `example.org`, `203.0.113.0/24`, `2001:db8::/32`. Secrets are named by environment variable.
- No exclamation marks, no emoji, no marketing adjectives (powerful, seamless, robust, blazing).
- The console does not explain itself. A page is labels, values, states (icon and word), counts, validation errors and failure messages: no paragraph under a page title or a section heading, no legend for roles or concepts, no footnote on how a value is computed, no field help that restates its label. What stays: one sentence where an action cannot be undone or a value is shown once ("This is the only time the key is shown."), the consequence on a failure or a check ("Gmail clips messages over 102 KB."), and the reason of a disabled control ("Only admins can do this. Ask an admin of Acme."). Explanations belong in the documentation and in this file.
- Buttons and dialogs are named verb first for what they do ("Ask the agent", "Approve version 3", "Create API key"); a page has at most one primary action. No "Submit", "OK" or "Click here".

| Context | Write                                                              | Avoid                        |
| ------- | ------------------------------------------------------------------ | ---------------------------- |
| Hero    | Run your own post office.                                          | The ultimate email platform! |
| Section | Return to sender, with the reason.                                 | Smart error insights         |
| Failure | connect timed out after 10s on port 25; outbound 25 may be blocked | Oops! Something went wrong   |
| Status  | Delivered 250, Deferred 451, Returned 550, Unsorted                | Healthy, Degraded, Dead      |
| Empty   | No mail in this tray yet.                                          | Nothing to see here!         |

## Logo

The mark is a postage stamp. A rounded paper frame holds an airmail blue face; on the face, three bars draw an SMTP exchange: the client line starts at the left, the server's two-line reply ends at the right, and its last line is coral.

- Geometry, in a 32-unit box (`packages/brand/src/geometry.mjs`): paper 2 to 30, corner radius 3.5, with a 0.6-unit `stamp-edge` stroke; face 5 to 27, corner radius 1.8; three pill bars 4.2 units high (radius 2.1), 6.4 apart, the first centered at y 9.6. Bars from the top: client from x 8 to 17.5, server from 12.5 to 24, server from 15.5 to 24 (the reply).
- The mark has no perforations: one drawing serves every size, from the 16px favicon to a slide. The perforated stamp is the component for tools (Components, Stamp): the same three bars, cut large on a flat face.
- Avatar (`assets/avatar.svg`, `png/avatar-1024.png` and `avatar-512.png`, opaque): for GitHub and other services that crop their own shape. The airmail face fills the whole square with no paper frame, and the three bars sit at 1.2 times their mark size around the center (`AVATAR` in `geometry.mjs`), so a circle crop keeps every bar. The service rounds the corners; the file stays square.
- Colors are printed ink and do not change with the theme: `stamp-paper` (#fbf8f1) frame and bars, `stamp-edge` (#d8ccb3) the frame's stroke so the stamp holds on paper grounds, `stamp-airmail` (#2451b3) face, `stamp-reply` (#ff9478) reply bar.
- `packages/brand/assets/mark.svg` is generated by `just build` and is the source of every logo file: favicon, navbar logo in both themes, README image, the Storybook brand.
- `just raster` (macOS with Chrome and Pillow) renders it into committed PNGs with transparent backgrounds: `packages/brand/assets/png/mark-{16,32,64,128,256,512,1024}.png`, the lockups `lockup-on-light.png` (ink text, for light grounds) and `lockup-on-dark.png` (paper text, for dark grounds) at 2x, and the favicon set in `packages/brand/assets/favicons`. Use the PNGs where SVG or web fonts are not available: slides, social profiles, documents. Rerun it after any change to the mark or the lockup.
- Lockup: the mark, a gap of a quarter of its width, and the wordmark `afluem` in Bricolage Grotesque weight 800, letter-spacing -0.02em to -0.03em.
- Never recolor the face or the bars, add or remove a bar, add a wordmark inside the stamp, or rotate the mark.
- Minimum size 16px. Clear space: 4 units on every side.
- Tools use the Afluem mark. A tool's own identity is its stamp (Components, Stamp) with its port and name.
## Color

Light (day shift) is the first theme and the fallback; dark (night shift) applies under `prefers-color-scheme: dark` or `data-theme="dark"`. The values were generated in OKLCH: neutrals at hue 85 with lightness set per role, airmail at hue 262, status at hues 150 (ok), 70 to 80 (warn) and 28 (fail). `just check` fails when a pair in `packages/tokens/src/contrast.json` falls under its floor in either theme: WCAG 2 4.5:1 for text and 3:1 for marks and control borders, plus APCA Lc 75 for `ink`, Lc 58 for `ink-muted` and Lc 55 for `airmail-text` on every ground.

- Grounds, from low to high: `surface-sunken` (the tray: code, keycaps, sidebars, the console window), `surface` (the page; envelope paper #f6efe1 / warm charcoal #141310), `surface-raised` (cards, envelopes, receipts, inputs), `surface-overlay` (menus, dialogs, toasts). `surface-hover` and `surface-active` are the hover and pressed fills on the page grounds. On `surface-overlay` they are too close to read (1.0:1 at night), so the highlighted item of a menu or the command menu is `airmail-soft` with a 2px `airmail-text` rule at its left. In dark, a higher ground is lighter.
- Lines: `line` hairlines between rows and around cards, `line-strong` for grouping dividers, tear lines and secondary button edges, `control-border` for inputs, checkboxes and radios (3:1).
- Ink: `ink` (#1d1a14 / #eee9df) for text and icons; `ink-muted` for metadata, timings and column headers. Nothing lighter than `ink-muted` carries text. `ink-inverse` is text on an ink fill.
- Airmail, the one brand color in the interface:
  - `airmail` fills primary buttons and checked controls; `airmail-hover` and `airmail-press` are its states; `on-airmail` is text on all three.
  - `airmail-text` is links, the `C:` prefix of a receipt, selected nav icons and the focus ring.
  - `airmail-soft` is the selected row, the input focus halo and the info ground; `airmail-line` borders active filter chips and info alerts.
  - In dark, airmail stays a deep blue fill (#3065cc) with white text; only `airmail-text` lightens (#97bbfb).
- Status follows the SMTP reply class and always carries an icon and a word: `ok` (2xx), `warn` (4xx), `fail` (5xx), `unknown` (no result). `ok`, `warn` and `fail` have four steps: the text color, `-soft` (alert ground), `-line` (alert border) and `-solid` (status dots and chart series, 3:1); `unknown` has the text color and `-solid`, because no alert is unknown. A status in a table or list colors its icon only; the word stays in `ink`. Airmail blue never means success; a status color never decorates.
- `danger` and `on-danger` are for destructive buttons only; form errors use `fail`.
- Focus is `focus` (`airmail-text`): a 2px solid ring offset 2px.
- Printed inks are the same in both themes and never appear as interface color: `stamp-airmail`, `stamp-vermilion`, `stamp-kraft`, `stamp-ink`, `stamp-paper`, `on-stamp-kraft`, `stamp-reply`, `stamp-edge`. They draw the mark, the tool stamps and the airmail band.

## Scales: counter and sorting floor

One identity at two scales. The counter is what the public sees; the sorting floor is where operators work all day. Both use the same grounds, ink, buttons, receipts and rubber stamps; the floor is smaller and denser, not another palette.

- Counter (the default): home pages, documentation sites, READMEs, share images and CLI output.
- Sorting floor (`console`): the self-hosted platform UI for messages, queues, domains, logs and settings. `data-layer="console"` on the app root, or on any subtree, switches the console scale; it works with `data-theme` on the same element, above it or below it. No token changes value under it: it changes sizes only.
- Buttons on the floor are 32px (`control-md`) with the `label` size. Small buttons (`--sm`, 28px) sit in table rows, lists and toolbars: they keep the edge and drop the offset shadow and the press, so a column of buttons does not cast a column of shadows.
- Postal objects on the floor: the session receipt prints each SMTP session (every delivery attempt of a message, a test send, a domain check); the rubber stamp appears once, on the verdict of one message or version; lists and tables use status. The airmail band runs once across the top of the console shell, as on a home page; the eyebrow names the area above each page title; the object a page is about (the message, a webhook delivery, the Send test dialog) takes the paper edge (`af-paper`, Layout). Stamps and envelopes stay on public pages.
- Type: IBM Plex Sans on the console scale, also for people's names and email addresses, and IBM Plex Mono for what a machine reads or writes: hosts, IPs, ports, ids, keys, codes, timings and the numbers of a table. Bricolage Grotesque sets the page title, the lockup and rubber stamps.
- Copy on the floor follows the documentation voice: no wordplay.

## Views: Journeys and Infrastructure

The console is one app with two views, so each person sees the work they do and nothing else. The view menu at the top of the sidebar switches them; each view has its own sidebar, as Settings does.

|                | Journeys                                                                                                | Infrastructure                                                                                                                        |
| -------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| For            | People who plan and send journeys: marketing, lifecycle, support                                        | People who run the mail server: platform and on-call engineers                                                                        |
| Answers        | Who gets what, when, and did it work?                                                                   | Is mail leaving, and if not, why?                                                                                                     |
| Pages and keys | `G H` Home, `G R` Review (with its count), `G A` Agent, `G J` Journeys, `G T` Templates, `G C` Contacts | `G O` Overview, `G M` Messages, `G Q` Queues (with its count), `G D` Domains, `G I` IPs and pools, `G U` Suppressions, `G W` Webhooks |
| Density        | `data-density="comfortable"`: `row-comfortable` (44px) rows, cards                                      | `data-density="dense"`: `row-dense` (36px) rows, machine values in mono                                                               |
| Primary action | Ask the agent (`C`)                                                                                     | Send test                                                                                                                             |
| Access         | No access, Edit, or Edit and approve                                                                    | No access, Read, or Operate                                                                                                           |

- What one view shows of the other: Journeys show one line when delivery affects their mail (a domain without DMARC, a paused pool), with "Open in Infrastructure" when the person has access and the name of an admin when not. Infrastructure shows journeys only as a source of volume, beside API keys and SMTP credentials. Neither view repeats the other's pages.
- A role (Admin or Member) decides who manages the workspace; access to each view is set per member on Members. Invite members (`C`) asks for the address, the role (Member by default) and the access to each view (Edit on Journeys and none on Infrastructure by default); the person shows in the list with "Invite sent" under the address until they join, and a toast confirms. A member without access to a view does not see it in the view menu, in the command menu or in a `G` key.
- Settings is its own area (`G S`): "Back to app" (and `Esc`) returns to the last page; the groups are Workspace (General, Members, Consent sources), Infrastructure (Instance, Sending limits) and Developers (API keys, SMTP credentials).
- Keyboard, as in Linear: `G` then a letter goes to a page in either view (and switches view when the page is in the other one), the hint appears 400ms after `G`, a sequence times out after 1.5s. `Cmd K` (`Ctrl K` off macOS) opens one command menu over both views; results from the other view name it in their group heading. `C` runs the view's primary action, `/` focuses a page's search, `J` and `K` move through a list and `Enter` opens the row, `?` lists the shortcuts, `Esc` closes. Shortcuts never fire in a text field, a menu or a modal dialog (a toast is not one), and the shortcuts dialog has an off switch (WCAG 2.1.4). Keys are drawn with `af-kbd`; a sequence is two keys joined by "then".
- Layout is stable: tables are `table-layout: fixed` with a width per column, counts reserve their width, and nothing moves while data loads. Rows already on screen stay at 60% opacity with `aria-busy` while a search, a filter or a sort loads; no spinner and no skeleton for a refresh. A list shows 25 rows and, at its foot, how many are shown of how many and Load 25 more, as in Linear and Vercel: the next rows arrive under the ones shown, which stay at full opacity, and the button keeps its label and focus while they load. There are no numbered pages. Filters, sort and the number of pages on screen live in the URL, so a reload shows the same rows. The 60% state is an accepted contrast deviation: status icons and muted text fall under 4.5:1 for the length of one request (recorded in `storybook/tests/a11y-exceptions.json`).
- Empty states are a title and at most one action ("No journeys yet." with Ask the agent). Errors name what did not load, say that nothing was changed, and show a reference.
- Send test, the primary action of Infrastructure (`C`): a dialog with To (first, mono), From and IP pool, and one primary button. While it sends, the button holds its label and focus (`loading`). The result replaces the form in the same dialog, titled for the address: the rubber stamp with the reply code, the message it created as a link, how long it took, and the session receipt. Focus moves to Done when the result arrives and back to To with Send another, which keeps the values; Done closes.
- A webhook delivery shows its attempts as a timeline (what happened and when, the next try pending), then the request as sent and the response as received, each in a code block with its copy button; Redeliver now sends the same event again without waiting. A response code is not colored; the status word carries the verdict.
- An SMTP credential is a username for a device or app that speaks SMTP, limited to the senders it may use ("May send as"); the connection values (host, ports with their TLS mode, auth mechanisms) sit in a card above the list. Create credential (`C`) asks for the username and the senders it may use, then shows the password once in the same dialog as an API key, named "password" in its copy button and its warning.
- A value shown once (a new API key): the dialog does not close on `Escape` or the backdrop and has no close button; it shows the value, its access and expiry, the one sentence, Copy key (primary) and Done, and Done asks once before closing when nothing was copied. Key lists show the prefix (`afl_live_`) and the last four characters, and how the key was last used (through the API, MCP or SMTP).
- Forms save explicitly, one save per form named for what it saves; "Saving..." shows only after 200ms; leaving with unsaved changes asks first. Destructive actions confirm with the consequence ("Requests with this key stop working at once. This cannot be undone.").

## Typography

Three families, all OFL 1.1, self-hosted: `@afluem/ui/fonts.css` imports them from the fontsource packages, so the console and the Storybook never ask a third party for a font. A self-hosted platform draws its own interface on a closed network.

- Bricolage Grotesque (`font-family-display`) for display lines, docs h1, stamp values and names, rubber stamps, and the lockup. Weights 700 and 800.
- IBM Plex Sans (`font-family-sans`) for prose, UI and the stamp issuer. Weights 400, 500 and 600.
- IBM Plex Mono (`font-family-mono`) for commands, transcripts, codes, hosts, ports, numbers, the eyebrow and stamp captions. Weights 400 to 600, tabular figures.

Scales (size/line height in px):

- Marketing: `display-xl` 76/72 weight 800, `display-l` 52/54 800, `display-m` 34/38 700, `lead` 18/30, `eyebrow` 11.5/16 mono 600 uppercase with 0.12em tracking.
- Docs: `doc-title` 32/40 (display, 700), `doc-h2` 22/30, `doc-h3` 17/26, `doc-body` 16/28, `doc-small` 14/22.
- Marketing action: `action` 15/20 600, the label of a home page button.
- Console: `page-title` 24/30 700 (one per view, in Bricolage Grotesque, as a docs h1 is; in mono 600 when the title is a machine value: a domain, an event), `title` 16/24 600 (a dialog), `heading` 14/20 600 (cards, sections, the title of a panel), `body-l` 14/22 (the composer, chat messages, the command menu input, navigation in the drawer), `body` 13/20 (running text, table cells, fields, menu items, the sidebar navigation), `label` 13/18 500 (form labels, buttons, tabs), `caption` 12/18 (help text, table headers and footers, status words, group labels).
- Data, in mono: `metric` 24/30 500 (the number of a metric card), `code` 13/22 (transcripts), `data` 13/20 (inline code, the install line, mono fields, secrets), `data-s` 12/18 (values in table rows, timestamps, tags, metadata), `data-xs` 11/16 (keycaps, counts, uppercase group headings).
- The console runs on four sizes, 11, 12, 13 and 14px, one whole pixel apart; body and label share 13px and differ by weight. Mono sits one step under the sans beside it in a row (12 beside 13) and equals it in a field.
- Every `font-size` in `components.css` is a `--af-text-*-size` token; `pnpm --filter @afluem/ui check` (in `just check`) stops on a raw size. The lettering of printed objects is exempt, because it is drawn to the object: stamps, rubber stamps (`af-rubber`, `--sm` at 16px), avatars and the workspace initials.
- Text utilities for a one-off: `af-text-title`, `af-text-heading`, `af-text-body-l`, `af-text-body`, `af-text-label`, `af-text-caption`, `af-text-data`, `af-text-data-s`, `af-text-data-xs`. A component's own rule wins over them; when a component needs another size, it gets a variant (`af-composer--compact`).
- A link without a class inside console text (`af-content`, `af-panel`, `af-card`, `af-dialog`, `af-toast`) is `airmail-text`, underlined; `af-link` is the same link anywhere else.

A display line may set one phrase in `airmail-text` ("Run your own post office." with "post office." in blue). Mono marks what a machine reads or writes, plus the postal labels listed above. A person's name and email address are read by people, so they stay in sans, also in a table, a title or a form field; an address pattern such as `*@example.com` is syntax and takes mono.

## Components

`packages/ui/src/components.css` holds every component as plain CSS on the tokens, with the `af-` prefix. Each one has a story in the Storybook, in both themes. Interactive states can be forced with `data-state="hover"`, `"active"` or `"focus"` for reviews and documentation.

Postal objects and public-page parts:

- Airmail band (`af-airmail`): an 8px diagonal stripe of the printed inks vermilion, paper and airmail. One per page, at the very top, on public pages and across the console shell (`af-shell > .af-airmail`, hidden from assistive technology). Never under text.
- Eyebrow (`af-eyebrow`): a mono uppercase chip on `surface-active` with a `line-strong` hairline, above a section title ("Guides", "Components") and, in the console, above the page title (`af-crumbs`: "Infrastructure", "Settings"). One per section. It never holds a host or an address, which are never uppercased.
- Stamp (`af-stamp` > `af-stamp-cols` > `af-stamp-sheet` > `af-stamp-face`): a modernist stamp in the manner of 1950s and 60s Swiss and Scandinavian issues, on a perforated paper margin. The flat face (4:5) carries the issuer `AFLUEM` (`af-stamp-issuer`, sans 600 uppercase) top left, the value (`af-stamp-value`, the port in display 800) and the caption (`af-stamp-caption`, what the port is for) top right, the mark's three bars (`af-stamp-bars`, three empty spans, `aria-hidden`) cut large and running off both edges, and the name (`af-stamp-name`) bottom left. The bars are paper; the third, the reply, is the second ink, half a pixel off register. Faces and their reply ink: airmail with coral (default), `--vermilion` with kraft, `--kraft` with vermilion and `on-stamp-kraft` lettering, `--ink` with coral. Widths 178px and 258px (`--lg`), 4:5. Stamps list projects; the face value is the port the tool speaks to, or the one it is best known for.
- Postmark: retired. A postmark sat over the stamp and fought its bars, and its date and result repeated what the rubber stamp and the address list already say. It returns only with a use that carries information nothing else on the page does.
- Rubber stamp (`af-rubber`, `--ok`, `--warn`, `--fail`, `--unknown`): the verdict of one session or check: the word in display 800 uppercase and the reply code in mono, double ruled, rotated -4deg. One per result.
- Session receipt (`af-receipt` with `af-receipt-head`, the dashed header that names the session at the left and its time at the right): the signature component; see below. `af-prompt` is the `$` of a command, outside the copyable text.
- Envelope (`af-envelope`, `--airmail`): a card for one target with an address list (`af-address`: From, To, Via, Stage, Reply, Reason), the stamp in the corner (`af-envelope-top`, `af-envelope-corner`), and the rubber stamp. Its edge and shadow follow the button tokens. The airmail edge is for hero use only.
- Install line (`af-install`): one command on `surface-sunken` with a dashed border, the `$` prompt in `airmail-text` outside the copyable text, and a Copy button (`af-copy`) that copies the command and reads "Copied" for 1.5 seconds. One per page, for the command the page asks the reader to run.
- Note (`af-note`): a dashed card with a `control-border` left rule and a "Note" eyebrow. For facts that prevent a wrong conclusion, not for tips.
- Home page layout: `af-hero` (two columns: the text and the hero object, one column under 860px), `af-hero-object` (a large stamp, `af-stamp--lg`), `af-display` (the display-l headline, one phrase in `em` set in `airmail-text`), `af-lead`, `af-actions`, and `af-title` for the blocks below the hero.
- Utilities: `af-sr` (text for assistive technology only), `af-muted` (`ink-muted` on any element), `af-strong` (ink at weight 500, for the name in a row), `af-identity` (a person in a list: avatar, name and one muted line), `af-kv` (labels and values in two columns; `--wide` for 90px labels), `af-link` (an inline link in `airmail-text`), and `af-skip` (the skip link, the first tab stop of a page).

Everywhere:

- Button (`af-button`, `--primary`, `--ghost`, `--danger`, `--sm`, `--lg`, `--icon`): the edge is `shadow-edge` (`shadow-edge-primary` on primary) and the drop is `shadow-stamp`. In day shift that is a 2px ink edge with a 3px hard offset, and pressing moves the button by `offset-press` (3px); at night the edge is a 1px `line-strong` hairline and nothing moves. On the console scale a button is 32px, and `--sm` (28px) keeps its edge without the offset or the press (Scales). Primary is airmail with `on-airmail` text, hover `airmail-hover`, pressed `airmail-press`. `:disabled` or `aria-disabled="true"` fades it to 45%; `aria-busy="true"` with an `af-spinner` shows loading. Buttons side by side sit 12px apart (`space-3`, in `af-page-header-actions` and `af-dialog-foot`), so one button's drop never touches the next. One primary per view, named verb first.
- Status (`af-status`, `--ok`, `--warn`, `--fail`, `--info`): the icon in the status color and the word in `ink`, with no ground or border, 22px high, for tables and lists where a rubber stamp is too loud. Color stays on the icon so a column of Delivered rows reads as quiet and a Returned row still stands out. Icons: Lucide `circle-check`, `triangle-alert`, `circle-x`, `circle-dashed`; `--info` (`clock`) is for states in progress such as Queued or Pending, never for success. A state brings its own icon only when the icon of its kind would misstate it: a pause for Paused, a clock for Deferred, a ban for Unsubscribed. Several in one cell sit in `af-status-group`.
- Tag (`af-tag`): a neutral mono label such as `TLS 1.3`. Dot (`af-dot`, `--ok`, `--warn`, `--fail`): a 7px `-solid` dot and a word, for a health value in a compact list such as the instance status. Count (`af-count`): a mono number pill.
- Key (`af-kbd`): a mono keycap on `surface-sunken` with a `line-strong` edge. A sequence is two keycaps joined by "then" (`af-kbd-group` with `af-kbd-then`); a chord is one keycap that names both keys (`Cmd K`). The hint after the first key of a sequence sits in `af-hint-layer`; the shortcuts dialog lists keys in `af-shortcut-group`.

Console kit:

- Field (`af-field` with `af-field-label`, `af-field-help` or `af-field-error`): the label above, help or error below, never both. Input (`af-input`, `--mono` for hosts and ids, `--select`, `data-invalid`, `af-input-affix` and `--end` for `https://` or `msg/min`): 32px, `control-border` edge, airmail edge and `airmail-soft` halo on focus, `fail` edge when invalid.
- Forms lay out with `af-form` (16px between fields) and `af-choices` (a fieldset of radios or checkboxes under its legend).
- Choices: `af-check` (checkbox and radio; `--cell` fills a table cell so the whole cell is the target), `af-switch` (applies at once; the off track is `control-border`, 3:1 on every ground; `--row` with `af-switch-state` puts the word On or Off at the end of a row), `af-segmented` (a `fieldset` of buttons with `aria-pressed`).
- Toolbar (`af-toolbar`) with a search `af-input` and filter chips (`af-chip`, `--active` for an applied filter, dashed when it only offers one) and, at the far end, `af-toolbar-end` (a range, a view toggle). A toolbar may open with the heading of its section instead of a search. The search of a list is 320px wide (`af-list-search`, and any `af-input` directly in a toolbar).
- Table (`af-table` in `af-table-box` and `af-table-scroll`, footer `af-table-foot`): 34px header with no fill and a `line` under it, 40px rows, `af-mono` and `af-muted` cells for machine values, `af-num` for right-aligned numbers, `af-truncate` for long text. `aria-selected="true"` marks the selected row with `airmail-soft` and a 2px airmail rule; `data-state="focus"` outlines the keyboard row.
- Card (`af-card` with `af-card-head`): a panel with a header line; `af-card-body` pads its content when it is facts rather than a table or a timeline. `af-item-list` is a short list inside a card: who or what, a title with one line under it, and one thing at the end. `Attention` uses it for what needs an operator (an icon by urgency, the fact and its consequence, one action); `ItemList` for anything else. `af-chart` frames an SVG chart on `line` gridlines: the bulk series (Delivered) in the `neutral` tone (`control-border`), and the status `-solid` colors only for the series that need attention (Deferred, Returned), its axis text in `data-xs`; `af-legend` names the colors, each swatch an `i` with `data-tone`. `af-mono` sets a machine value in IBM Plex Mono. Metrics (`af-metrics` > `af-metric`, `af-metric-label`, `af-metric-value`, `af-metric-delta`): mono values with a sparkline in the series' `-solid` color; `af-legend` names chart series.
- DNS record (`af-dns-row` with `af-dns-kind` and `af-kv`): the record type and host, the expected value with a copy button (`af-icon-button`), what DNS returned (`code[data-invalid]` when it differs) and a status.
- Timeline (`af-timeline` with `af-timeline-mark`, `--ok`, `--warn`, `--fail`, `--pending`, and `af-timeline-body`): the history of one message as stages, each with its reply and a time; a stage that never ran is absent. Each delivery attempt has its session receipt under the timeline (Signature).
- Feedback: `af-alert` (info by default, `--warn`, `--fail`; a bold first line and a `small` second line), `af-toast` (confirms, on `surface-overlay`; its icon takes `af-warn` or `af-fail`, its buttons sit in `af-toast-actions`), `af-dialog` with `af-dialog-body` and `af-dialog-foot` (asks once and names the object; destructive dialogs ask to type the name; 440px, `--wide` 520px; never taller than the viewport: the body scrolls and the footer stays; `af-dialog-foot-note` is a question at the left of the footer), `af-empty` with `af-empty-icon` (a title and at most one action; an error adds that nothing was changed and a reference).
- Navigation: `af-tabs` (`aria-current="page"` on the active tab), `af-tooltip` with `af-tooltip-bubble` (a short label over a control; `af-tooltip-popup` is the positioned sentence, up to 300px wide), `af-command` (the command menu: `af-command-input`, `af-command-list` holding `af-command-group` as a listbox with `af-command-item` as options, and `af-command-empty` when nothing matches).
- App shell: `af-shell` (the airmail band across the top, sticky and counted in the window height, so a short page fits the window and its panel closes 8px above the bottom; the sidebar, `size-sidebar-app` 240px, and the content on `surface-sunken`; `af-shell--app` fills the viewport and keeps the sidebar in place while the content scrolls), `af-sidebar` opened by the view menu (`af-view-switch`: the workspace initials in `af-initials`, the workspace name and the current view; it opens `af-menu` in `af-menu-positioner`), then `af-nav` (28px rows (`control-sm`) in `body`, 16px icons, `aria-current="page"` on the current link, marked by the `surface-active` fill alone; 36px rows in `body-l` inside the drawer, for touch; a count at the end of the row, groups split by an `hr`, settings groups labelled in `small`), and in Infrastructure `af-health` (listener ports, queue, disk, version and `af-health-update`) at the foot. `af-content` is the panel on `surface`, opened by `af-page-header` (`af-crumbs` as an eyebrow, the `page-title` in Bricolage Grotesque, `af-page-header-actions`). The first tab stop is `af-skip` ("Skip to content"). Under 1000px the sidebar leaves the page and `af-topbar` (48px: the menu button, the workspace, the view) opens it as `af-drawer`, a modal dialog that closes on a link, on `Escape` and on the backdrop; split layouts (`af-split`, `af-detail`) stack and a journey scrolls sideways.
- Menu (`af-menu` with `af-menu-user`, `af-menu-item` and its keys at the right, `hr` between groups, `small` group labels; `af-menu-item--danger` for the one action that cannot be undone, last and under a separator): the view menu holds who is signed in, the two views as `menuitemradio`, Settings, Command menu, Keyboard shortcuts and Log out.
- Shortcut hint (`af-shortcut-hint`): the destinations of `G` and their keys, at the bottom center of the content.
- Row link (`af-rowlink`): the one link of a table row, named for the object. Its `::after` covers the row, so a click anywhere on the row, a middle click and Open in new tab all work on a real link; the row shows the focus ring while the link holds keyboard focus, and other controls in the row sit above the link with their own tab stop. Sort header (`af-sort` with `af-sort-icon`): a link or a button in a `th` with `aria-sort`; the arrow shows only on the sorted column and under the pointer. A table with a width per column is `af-table--fixed` (`af-col-select` is the 44px selection column, `af-table-empty` the cell that holds an empty state): cells cut long text with an ellipsis, and the table never gets narrower than `--af-table-min` (the fixed widths plus 120px per flexible column; 640px when unset), so in a narrow box it scrolls sideways inside `af-table-scroll` instead of crushing a column. A scrolling table with nothing to focus gets `tabindex="0"`, `role="region"` and a label on `af-table-scroll`.

- Lists: the foot of a list (`af-table-foot`: the count as a status, "25 of 18,402", and `af-load-more` with Load 25 more, gone once every row is shown; `af-list-keys` holds the J, K and Enter hint, hidden from assistive technology, and leaves under 1000px), the selection bar of a list with bulk actions (`af-selection-bar`: the count, one fact about the selection, `af-selection-actions`), always present, and pending rows (`af-pending` on the table box with `aria-busy` on its region: the rows already shown stay at 60% until new ones arrive).
- A file a person brings (`af-filedrop`): a 120px dashed zone on `surface-sunken` with one button and "or drop it here"; a chosen file turns it into `af-filedrop--filled`, one row at the same height with the file name, one line of facts ("1,240 rows, 6 columns"), Replace and Remove.
- Progress (`af-progress` with a filled `span` in `airmail-text` and `role="progressbar"`; the same 6px track as `af-share-bar`, which splits it between authors): a quantity with an end, such as an IP warm-up (day 9 of 30).
- Secret (`af-secret`): a stored secret, masked except its last four characters, with Reveal and Copy; rolling it is a separate action beside it.
- Shortcuts list (`af-shortcut-list`): what each key does and its keys, in the shortcuts dialog.

Agents and people (console); the rules are in Agents and people below:

- Avatar (`af-avatar--agent`, `af-avatar--person`, `--lg`): 20px, 28px large. An agent is a rounded square on `airmail-soft` with the mark's three bars; a person is a circle on `surface-active` with initials. Author line (`af-author`): avatar, name in `b`, what they did and when.
- Agent chat: `af-thread` of `af-msg` (avatar, `af-msg-head` with name and time, `af-msg-body`); an attached file (`af-file`, `af-file-head`, `af-file-icon`, a compact `af-table` preview); the agent's readout of what it found (`af-readout`, `af-readout-row`: icon, fact, consequence, one action); a plan (`af-proposal` with `af-proposal-head`, `af-steps` numbered with `af-step-kind`, `af-proposal-foot`); the composer (`af-composer`, `af-composer-bar` with an attach chip and the send button; `--compact` is the one-line composer of a side panel, in `body`).
- Workspace layout: `af-narrow` (a 560px measure for an empty page or a short form), `af-stack` (blocks one under another, 12px apart; `--tight` 2px, `--loose` 24px), `af-row` (things side by side, centered, 14px apart), `af-columns` (two columns of cards, equal, or `--lead` for a wider first one; one column under 1000px), `af-split` (content and a 340px `af-panel` at its side, the layout of every detail page; `--narrow` for 320px), `af-panel` sections with a mono `h4`, `af-panel-row` and `af-panel-note`.
- Template editor (`af-editor` of `af-editor-row`: the author's avatar in a 44px margin, then the block; `af-editor-block--selected`; `af-email-meta` for subject, preview and from). The email sets `--af-email-surface` and `--af-email-ink`; they are its own colors, not tokens. A change note (`af-change`) shows who edited the agent's draft, the diff (`af-diff`: `del` then `ins`) and Restore the draft. Authorship share (`af-share`, `af-share-bar`, `af-share-legend`): airmail for the agent, `ink-muted` for people.
- Validation (`af-checklist-group` with a mono heading and count, `af-checklist-row`: icon, check, detail, value). Approval states (`af-states`): Draft (`af-status`, dashed icon), In review (`--info`), Changes requested (`--warn`), Approved (`--ok`).
- Email preview (`af-preview`, `af-devices`, `af-device` with `af-device-frame` and `--phone`): desktop at 600px, mobile at 320px, mobile in dark mode, side by side.
- Journey (`af-journey`, a dotted `surface-sunken` canvas; `af-flow`; `af-node` with `af-node-head` (kind and last author), `af-node-body`, `af-node-foot` (counts), `--selected`; `af-node-select`, the button in the title whose hit area is the whole node; `af-node-here`, the airmail dot for contacts waiting now; `af-edge`; `af-branch` with `af-branch-label` tags; `af-add`). `af-exit` is the pill where a branch leaves the journey: a label and a count.

## Agents and people

Afluem is built by agents and people together, so the record of who did what is part of the interface, never a log behind it.

- Authorship is always visible. A square avatar is an agent, a circle is a person: shape carries the meaning, color is the second cue. The avatar in an object's corner is whoever changed it last; the editor keeps each block's author in its margin; a person's edit to an agent's draft keeps the diff and a way back.
- Only a person with Edit and approve on Journeys approves. Approval locks a version; any later edit, by a person or an agent, opens the next version as a draft. The rubber stamp (`af-rubber--ok`, the word and the version) appears once, on the version that sends.
- Checks speak like delivery: ok, warn and fail, each with an icon and a word. A failed check blocks approval; a warning is shown to the approver and does not block.
- A journey shows where every contact is: each step names its kind, its last author and its counts, the airmail dot marks contacts waiting now, and counts add up across a branch.
- The agent reads before it drafts and says what it found: rows, duplicates, invalid addresses, the column mapping, a missing consent source. It may read, draft, validate and explain. A person approves, starts, pauses or stops a journey, and adds domains and consent sources; the agent says so instead of doing less.
- Agent copy is plain and first person ("I kept the most recent row"), never cheerful, never a claim about itself.

## Signature: the session receipt

Every tool prints its exchange the way a post office counter prints a receipt.

```
SESSION RECEIPT                                smtp.example.com:587
C: connect 203.0.113.25:587                          24.1ms
S: 220 smtp.example.com ESMTP ready                  18.4ms
C: EHLO probe.example.net
S: 250 smtp.example.com, 3 extensions                12.0ms
   certificate trusted, expires 2026-12-28
                                                     ------
                                                    131.4ms
```

- `C:` lines are what the tool sent (`af-c`, `airmail-text`), `S:` lines what the server replied (`af-s`, `ink-muted` prefix). Indented lines are facts the tool derived.
- Timings sit in a right-aligned column in `ink-muted` (`af-dim`); the total sits under a dashed rule. A stage that never ran is absent, not zero.
- Check words use `af-ok`, `af-warn` and `af-fail`. Reply codes are not colored; the rubber stamp or status word next to the receipt carries the verdict.
- The receipt has a dashed rule under its header and a torn bottom edge. The header names "Session receipt" (uppercase) and the target (as written, never uppercased).
- In the console, the message page shows the receipt of each delivery attempt under its timeline, picked by attempt number (`Receipt` in `@afluem/react`, `Segmented` for the attempt); a test send prints one in its result. The header names the attempt and the host it reached. The domain page shows the receipt of its last DNS check under the records: `C:` is the query (type and name), `S:` the answer, a note under each answer says whether it matches, and the header names the resolver.
- The `pre` of a receipt takes `tabindex="0"`, so a keyboard reaches it when a narrow screen scrolls it sideways.
- Inside a dialog the receipt sits on a tray (`af-tray`, `surface-sunken` with a `line` edge), so the paper reads as an object on something. A result with a receipt uses the large dialog (`af-dialog--lg`, 720px) and `af-verdict`: the rubber stamp and its facts in a column at the left, the receipt at the right, so the stamp takes no row above it; under 760px of width they stack. On a window under 760px tall every dialog moves up to 16px from the top. A Send test result then fits without scrolling from about 660px of window height; below that the dialog body scrolls and the receipt keeps its full height, so every line and the torn edge stay reachable. A receipt never scrolls inside a dialog that also scrolls.
- On a terminal the tool prints the same layout without the header and the tear, with color only when stdout is a TTY and `NO_COLOR` is unset.

## Layout

- 4px base spacing (`space-1` to `space-24`). Docs use up to `space-12`; home pages add `space-16` and `space-24`.
- Home page: the airmail band, the navbar with the lockup and a 2px ink rule under it, then the hero (`af-hero`): eyebrow, headline, lead, two buttons, the install line, and the hero object: the project's large stamp, or an airmail envelope on the Afluem home page. Then a stamp sheet of the projects, then sections each opened by an eyebrow and a display-m title.
- Docs: sidebar 256px on `surface-sunken`, a reading column of at most 720px, an on-this-page list. Docs h1 is display 700; h2 has a dashed `line-strong` rule under it. Docs use receipts, rubber stamps, notes and the install line; stamps and envelopes stay on home pages.
- Controls: `control-sm` (28px), `control-md` (32px) in the console and docs, `control-lg` (40px) for buttons on home pages. Console table rows are `row` (40px).
- Console: a 240px sidebar (`size-sidebar-app`) and the content panel on the `surface-sunken` window, inset 8px, `radius-lg`; the page header opens the panel; 20px between blocks.
- Radii are paper-small: `radius-xs` 2px for stamp faces, `radius-sm` 4px for keycaps and buttons, `radius-md` 6px for inputs, chips and code, `radius-lg` 8px for cards, envelopes and panels, `radius-xl` 12px for dialogs and the command menu.
- Paper (`af-paper`): the 2px ink edge and the hard offset of a button or an envelope (`shadow-edge` and `shadow-stamp`; a hairline and no offset at night), on the one object a console page is about: the message card, a webhook delivery's attempts, the Send test dialog. Lists, tables, metrics and side panels keep hairlines, so a dense page has one paper object, not twenty. The edge is drawn over the content (`::after`), so a dialog footer's ground never covers it and the frame stays closed. A receipt keeps its own paper and torn edge: its mask would cut an outer shadow.
- Elevation is a hairline first: `shadow-xs` on raised controls in light, `shadow-sm` for the objects a person works on (a proposal, the composer, a journey node, an email preview), never for a plain card, `shadow-lg` for floating layers, the only blurred shadow. `shadow-stamp` is the hard offset of buttons, stamps and envelopes in day shift; `shadow-edge` and `shadow-edge-primary` draw button edges. In dark, height is lightness and only floating layers cast a shadow.
- Rules: solid `line` hairlines between rows, dashed `line-strong` for tear lines, receipt headers, docs h2 and notes. A dashed border on a control means "add" (an offered filter chip, the add-step button of a journey); no other control is dashed.

## Code and commands

- Code blocks (`af-code` with `af-code-head` and a `pre`; `CodeBlock` in `@afluem/react`): IBM Plex Mono `code` on `surface-sunken` inside a `line` border, `radius-md`. The name of the block (a file name, "Request, attempt 2") is a `caption` line above the code with a dashed rule under it and a copy button at its end. The `pre` takes `tabindex="0"` so a keyboard reaches a line that scrolls.
- No syntax colors: comments are `ink-muted`, keywords weight 600, everything else `ink`. Hue stays with status and brand.
- A copyable command never contains the prompt sign; the prompt is drawn with `user-select: none`.
- A long line scrolls inside its block, never the page.

## Documentation sites

Docs sites are built from a separate Hugo template repository, focused on documentation for the organization's small tools. It consumes `@afluem/tokens` and `@afluem/ui` and owns its theme mapping, shortcodes and build; this file sets how the sites look (Layout, Components, Voice and copy).

- Feature cards and hero elements carry no inline `style=` colors or gradients.
- Every page has a Markdown version and the site serves `llms.txt`.
- `static/favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `android-chrome-192x192.png` and `android-chrome-512x512.png` from `@afluem/brand/favicons` (`packages/brand/assets/favicons`), rasterized from the mark by `just raster` (macOS with Chrome and Pillow) and committed. A site's `site.webmanifest` uses `surface` (#f6efe1) for `theme_color` and `background_color`.

## READMEs

GitHub loads no fonts or CSS, so a README carries the mark, the order and the voice. Every repository starts from `templates/README.md`:

1. The mark (`mark.svg`, 48px). It is the same in both GitHub themes.
2. `# <project>`, then one sentence: what it does and its scope.
3. One short paragraph of facts, then one links line (Documentation, Quickstart, the main reference, API docs).
4. Real output in a fenced block with no language, using reserved names.
5. `## Install`, `## Use`, `## With AI agents` (when the project ships a skill or JSON contract), `## Scope`, `## Project`.

- No emoji, no badge walls (license and latest release at most), no screenshots of text. Wordplay is allowed in the one-sentence description only if it is also exact.

## Motion

- Hover: fills and colors at `duration-fast` (120ms) with `ease-out`. Press: buttons in day shift move `offset-press` (3px) and lose their drop at `duration-fast`; at night, and for small buttons on the console scale, nothing moves. Switches and opening layers (dialogs, the command menu, the drawer) fade at `duration-base` (160ms). Nothing slides in the console.
- Rubber stamps and stamps do not animate.
- Under `prefers-reduced-motion: reduce` every duration token is 0s and keyframed animations are removed.

## Themes

- Pages built on `tokens.css`: light by default, dark under `prefers-color-scheme: dark`; `data-theme="light"` or `"dark"` on any element forces a theme for that subtree. No `dark:` variant, no per-component theme prop.
- A new color token goes into both theme files with the grounds it reads on and its pairs in `contrast.json`. Stamp inks keep the same value in both files. Theme files hold color, shadow and offset tokens only.
- `data-layer="console"` switches the console scale on any subtree and combines with `data-theme` (Scales).

## React

`@afluem/react` is the console in React: Base UI 1.9 for behavior, the `af-*` classes of `@afluem/ui` for every pixel. It adds no CSS of its own; the inline styles are the ones that carry data: a column's width in `DataTable` and the filled part of `Progress`. Files with state, effects or handlers start with `"use client"`, and every component renders on the server. The conventions follow Base UI, which shadcn/ui made its default in July 2026, and the keyboard model of Linear and GitHub.

- Package: one package, a subpath per component (`@afluem/react/dialog`) plus the root barrel; ESM only; React 19 and `@afluem/ui` are peers; `sideEffects: false`. TypeScript, the one exception in this repository, so consumers get types. Inside the repository `exports` points at `src`, so the Storybook and the tests need no build; `publishConfig.exports` points the published package at `dist`, which `tsc -p tsconfig.build.json` emits file by file with declarations and each `"use client"` kept. No bundler.
- Folders: `packages/react/src/<component-kebab>/` with `<component>.tsx`, `index.ts` and the colocated `<component>.test.tsx`. Stories live in `storybook/stories/react/`, one file per group (Basics, Pages, Forms, Lists, Records, Charts, Overlays, Shell, Agent, Journey, Template). One story per component: a component that has a React component is shown by its React story only; the HTML stories under Counter are for the public-page objects without one (stamp, envelope, hero, small parts), which the Hugo docs sites use as HTML. Each group has a docs page with one props table per component, written from the types and the comments on the props; a component is listed in its group's `subcomponents` so it gets one.
- Parts keep Base UI's vocabulary in a namespace: `Dialog.Root`, `Dialog.Trigger`, `Dialog.Popup`, `Dialog.Title`, `Dialog.Close`. Composition is `render` only (`render={<a href="/journeys" />}`); no `asChild`, no `as`.
- Appearance props are words: `variant` (`primary`, `secondary`, `ghost`, `danger`) and `size` (`sm`, `md`, `lg`), plus booleans such as `loading` and `disabled`. One table per component maps props to classes (`buttonClassName`). `className` takes a string or a function of state and is added after the classes.
- Controlled state is `open` with `defaultOpen` and `onOpenChange`, `value` with `onValueChange`, as in Base UI.
- Base UI marks state with presence attributes (`data-open`, `data-highlighted`, `data-starting-style`, `data-ending-style`); the CSS selects them beside the `data-state` values used for forced states in reviews. Floating layers use `af-layer` and `af-backdrop`; toasts sit in `af-toast-viewport`.
- Shortcuts go through `ShortcutsProvider` and `useShortcut({ keys, description, group, run })`, one registry that also writes the `?` dialog. Keys are `"g h"` (a sequence, 1.5 seconds, the hint after 400ms), `"c"` (a single key) or `"mod+k"` (Cmd on Apple platforms, Ctrl elsewhere). Nothing fires on key repeat, during IME composition, in a text field (chords excepted), with a menu or a modal dialog open (a failure toast is not one), or with Shift on a letter; a chord takes only the platform's modifier, and when two mounted shortcuts share keys the last one mounted runs. The off switch in the `?` dialog turns single keys and sequences off and keeps chords, stored in the `af-shortcuts` cookie (WCAG 2.1.4). Shortcuts are told in the `?` dialog, where each row reads its keys as text ("G then H"); `aria-keyshortcuts` is not used, because ARIA cannot write a sequence. `Kbd` takes `shortcut="mod+k"` and draws the platform's key after hydration (Ctrl on the server).
- Links: `LinkProvider render={(props) => <Link {...props} />}` sets the router link once; rows, sort headers, pages and the sidebar render through it, and `AppShell` provides it from `renderLink`. Without it they render `<a>`.
- Scale: dialogs, menus, toasts and the drawer render in a portal on `body`, so an app sets `data-layer="console"` on `html` or `body`, not on a wrapper.
- Detail pages: `Tabs` (the parts of one record, as links with their own URLs), `Card` (a titled box; `padded` for facts, bare for a table or a timeline), `Timeline` (stages with how each went said in words too), `Panel` with `PanelSection` and `KeyValue` (the record's facts at the side), `DnsRecord` (what to publish, what was found, whether they agree), `CopyButton` (copies one value and confirms in place), `Metrics` with `Metric` (a change takes `tone` only when it is good or bad, and may end in a `Sparkline`), `Progress`, `Attention` (what needs an operator, worst first, with the urgency said in words) and `SecretField` (a stored secret, masked until revealed or copied; the value is asked for only then) `Receipt` (one SMTP session: `C:` and `S:` lines, a timing column and its total) and `CodeBlock` (machine text with its name and a copy button).
- Charts: `BarChart` stacks counts per bucket on three round gridlines and a zero line, the bulk series in `neutral` and the rest in the status colors, as one image with a name; `Legend` names its colors in text; `Sparkline` is decoration beside a number that is already written. `DataTable` takes `bare` inside a `Card`. Headings follow the page: the `PageHeader` is the h1, a card or a panel section is an h2.
- Settings: `SettingsShell` is the settings area, on the same frame as `AppShell`: "Back to app" first, then the pages in named groups; Escape returns to the app when no field, menu or dialog holds it.
- Template review: `TemplateEditor` lays an email out block by block (`EditorRow` puts who last wrote each block in the margin, `EditorBlock` holds the email's own markup, `EmailMeta` is what the inbox shows first), `ChangeNote` reads a change as who, what it was and what it is now, and `AuthorShare` splits a version by author. `Checklist` groups every check with the count on top and says each result in words; `EmailPreview` frames the email in a `Device` per client, at a real width and in the email's own colors.
- Agent chat: `Thread` of `Message` (from "agent" or a person's name; the avatar's shape says which), `FileAttachment` (the file and its first rows, in a `DataTable` with `layout="auto"`), `Readout` (what the agent found, each line said as ready, to check or left out), `Proposal` (the plan step by step, its status, the ways forward and what still needs a person) and `Composer` (Enter sends the trimmed text, Shift+Enter is a new line, nothing sends while empty or composing; `compact` for a side panel).
- Journeys: `Journey` is the canvas; inside it `JourneyNode` (kind, last author, title, facts; with `onSelect` the whole node is one button that says whether it is selected), `JourneyEdge`, `JourneyBranch` with a `JourneyPath` per answer, `JourneyExit` and `JourneyAdd`. `RubberStamp` is the verdict on one thing, with the code it is about; `Tag` is a mono label. `Timeline` takes a `lead` per item for a history of who did what, and `flush` inside a panel; `PanelRow` takes a `note` under its label.
- Forms: `Field` (a label above, one control, a help or an error below, never both) wires `Input` (`mono`, `prefix`, `suffix`) and `Select` (the native one) to their label and message. `Checkbox` and `RadioGroup` wait for Save; `Switch` applies at once. `FileDrop` takes one file by drop or picker and then shows it with Replace and Remove. A form in a dialog opens with the focus on its first field.
- Notices and short lists: `Alert` (`role="alert"` only for a failure), `ItemList` (who, what, and one thing to do or know about each), and `Metric` with `href` when the number opens the list behind it.
- Tooltips: `Tooltip` shows one sentence on hover and on keyboard focus. With `describe` the sentence is also the control's description, read without hover: the way a disabled `Button` carries its reason, with `focusableWhenDisabled` so a keyboard reaches it.
- Menus: `Menu.Root`, `Menu.Trigger`, `Menu.Popup` (the portal and the positioner, ending at its trigger), `Menu.Item` (`variant="danger"`), `Menu.Separator` and `Menu.GroupLabel`. A row's actions open from an `IconButton` named for the row.
- People: `Avatar`, and `Identity` for a person in a list (avatar, name, one muted line); it says the name once.
- Pages: `PageHeader` (the area as an eyebrow in `crumbs`, never a host, since the eyebrow is uppercase; the h1; a count; one line; actions), `Toolbar` (search, chips and an `end` control) and `Segmented` (one choice out of a few, applied at once). `IconButton` is the 24px icon-only button; its `label` is required.
- Screens: a screen in the Storybook is a React component under `storybook/stories/screens/`, inside the real `AppShell` or `SettingsShell` with shortcuts, the command menu and toasts working. All 31 screens are built this way; a story that returns an HTML string documents one public-page object, never a screen. Overlays (toasts, the shortcuts dialog) are shown in `React/Overlays`, not as screens.
- Components: `AppShell` (the two views, the view menu, the nav and its G keys, the skip link, and the drawer under 1000px), `CommandMenu` (Cmd K, words in any order across both views; `filter={false}` with `onQueryChange` for results from the server), `Dialog` (`Popup` draws the portal and the backdrop, `wide` for 520px, `af-dialog--lg` on its class for 720px; `Portal` and `Backdrop` for composing them), `SecretDialog` (a value shown once; `noun` names it, "key" by default, in the copy button and the warning; it opens with the focus on the copy button; when the clipboard refuses, it says so and selects the value), `ToastProvider` with `useToast` (Undo, `priority: "high"` for failures), `Button` (on Base UI: while `loading` it keeps the focus and ignores presses; with `render` a link stays a link and is `aria-disabled` when disabled), `Status`, `Avatar`, `Kbd`, `LoadMore` (the count and Load more; a real link through `href` so the rows on screen live in the URL; `keysHint` for the list the keyboard drives), `SelectionBar` and `useRowNavigation` (J and K over `.af-rowlink`).
- Lists: `DataTable` (columns as data with fixed widths, the row link, a `detail` line under a value that stays out of the link's name, sort headers with `aria-sort`, selection with select all, `pending` and `empty` that keep the header), `ListSearch` (250ms after the last key, Enter at once, Escape clears, `/` focuses it), `FilterChip` (offered or applied, with a named remove button) and `EmptyState` (a title and at most one action). Sorting, filters and pages run on the server and live in the URL: `parseListParams` reads `q`, repeatable filters, `sort` (`-time` for descending) and `page` (how many pages are on screen); `listSearch` writes them with defaults left out and back to page 1 when the search, a filter or the sort changes; the app replaces the URL with its router. TanStack Table is not used: its client-side models would sit idle, and it can enter inside `DataTable` without changing the API if a list ever sorts on the client.
- Tests: Vitest with jsdom and Testing Library, colocated, one test per behavior a screenshot cannot show (keys, focus, dismissal, filtering). `just check` runs the typecheck and the tests.

## Iconography

- Lucide, outline, 16px with stroke 2 in UI, 20px with stroke 1.75 on home pages, `currentColor`.
- Status icons are fixed (Components, Status). No icon-only control without an accessible name.
- No clip art: no envelopes, pigeons, mailboxes or @ signs as illustrations. The postal objects in Components are the only illustrations.

## Do and don't

- Do use a postal object only where it stands for something: tool, date, verdict, session, target.
- Do keep airmail blue the only brand color in the interface; vermilion and kraft stay printed inks.
- Do set every command, code, host, port and timing in IBM Plex Mono.
- Do keep docs, errors and CLI output free of jokes.
- Don't add paper textures, noise, wax seals, sepia filters or torn-paper images.
- Don't use the airmail band more than once per page or under text.
- Don't color a status with brand colors or a brand element with status colors.
- Don't draw navy, lavender or a second accent in the night shift; it is the same ink at night.
- Don't give a project its own logo; give it a stamp.

## Implementation

| Path              | What                                                                                                                                                                                                                                                                                                                                                                                     |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/tokens` | DTCG JSON in `src/` (`base.json`, `theme.light.json`, `theme.dark.json`, `contrast.json`), built by Style Dictionary 5.8.0 into `dist/tokens.css`, `tailwind.css`, `index.js`, `contrast.json`                                                                                                                                                                                           |
| `packages/brand`  | The mark geometry (`src/geometry.mjs`) and the generated `assets/mark.svg`                                                                                                                                                                                                                                                                                                               |
| `packages/react`  | `@afluem/react`: React components on Base UI that render the `af-*` classes (React)                                                                                                                                                                                                                                                                                                      |
| `packages/ui`     | `src/components.css`: every component, plain CSS on the tokens; `check.mjs`, the type scale gate                                                                                                                                                                                                                                                                                         |
| `storybook`       | The Storybook (`@storybook/react-vite`, React 19.3): MDX foundations and a story per component and screen, published to GitHub Pages by `.github/workflows/pages.yml` after each release, from the release tag. A story returns either an HTML string (a public-page object without a React component: the preview decorator injects it and Show code shows the HTML) or a React element |
| `templates`       | `README.md`, the README template for the organization's tools                                                                                                                                                                                                                                                                                                                            |

- `@afluem/ui/components.css` sets `box-sizing: border-box` on every `af-*` element, its descendants and pseudo-elements, at zero specificity, so a size token is the rendered size. `@afluem/ui/layered.css` is the same file in `@layer af` for apps that order their cascade with layers (`@layer af, app;`). Stacking uses the `z-*` tokens (band 30, hint 40, backdrop 50, layer 51, menu 55, toast 60, skip 70). Every interactive element shows a 2px `focus` ring on keyboard focus, and under `forced-colors: active` surfaces and controls draw a system-color border and the highlighted item an outline.
- Every story is a test (`storybook/tests/stories.spec.js`, Playwright 1.65.1 with axe): `just visual` builds the Storybook and, inside the Playwright container pinned by digest in the `justfile`, compares each story with its reference screenshot in both themes at 1280px, the screens again at 375px, and runs axe for WCAG 2.2 A and AA. References live in `storybook/tests/__screenshots__` and are rendered on linux/arm64, on a laptop and in CI alike (`ubuntu-24.04-arm`), so the two agree. After an intended visual change, `just visual-update` rewrites them; the image diff is part of the review. An accepted axe finding is one line in `storybook/tests/a11y-exceptions.json` with its story, rule and reason. `storybook/tests/flows.spec.js` drives each interactive flow of a screen with the keyboard and the pointer, as a person would (Send test, picking an attempt, Check DNS now, Redeliver now, Load more, Invite members, Create credential), and checks what a screenshot cannot: focus, busy states and the rows that arrive; a new flow on a screen gets a test there. It runs in the same container, so `just visual flows` runs it alone. `just check-ci` is `just check` plus `just visual`.
- Four packages are published to npm from this repository: `@afluem/tokens`, `@afluem/brand` (the files under `packages/brand/assets`, with no JavaScript), `@afluem/ui` and `@afluem/react`, with one shared version. `just pack` builds and packs them into `dist-packages/`; `just package-check`, part of `just check`, runs publint on each tarball and Are the Types Wrong on the two with types, every subpath included. Versions and `CHANGELOG.md` come from the commit titles through release-please: the `release` workflow keeps one release pull request open, and merging it tags the version, packs in one job and publishes in another through npm trusted publishing, with no stored token (`.github/CONTRIBUTING.md`, Releases).
- `dist/tokens.css`: `--af-*` variables, light first, dark under `prefers-color-scheme: dark`, `[data-theme]` on any element, durations 0s under reduced motion.
- `dist/tailwind.css`: a Tailwind CSS 4 `@theme inline` block without the default palette.
- `dist/index.js`: resolved values for SVG generation and other places without CSS variables.
- The build stops when the theme files hold different tokens, a theme file holds anything but color, shadow and offset tokens, a text style lacks a size, line height or weight, or a contrast pair is under its WCAG or APCA floor. Colors appear only in token files and the generated mark; the `#000` and `#0000` values in `components.css` are mask alpha and `transparent` is an empty shadow, not colors.
