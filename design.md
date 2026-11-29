# EHLO Guild design system: Pigeonhole

EHLO Guild builds open source tools for people who run their own email: infrastructure and developer tools for sending, receiving and checking mail without a provider in the middle. Pigeonhole is its identity. The guild is a sorting office: every tool is a stamp, every session gets a receipt, every result gets a rubber stamp, and the whole thing is printed in letterpress ink on envelope paper.

The system covers project home pages, documentation sites, READMEs, share images, and the CLI output and dashboards the tools render. It is light-first (day shift); the dark theme (night shift) is designed to the same standard and ships beside it.

`just preview` serves the living style guide with every component in both themes. `just docs` serves the documentation site in `docs/`, built with this system's own Hugo kit.

## Principles

- Postal objects carry meaning, never decoration. A stamp is a tool, a postmark is a date and a result, a rubber stamp is a verdict, a receipt is a session, an envelope is one target. If an object does not stand for one of those, it is not drawn.
- The post office and SMTP share a vocabulary: envelope, relay, deferred, returned to sender, postmaster. The identity uses only metaphors the protocol already uses.
- Paper on a desk. Grounds are paper, borders are ink, shadows are hard offsets with no blur, buttons press down onto the page. No gradients other than stripe and perforation patterns, no glass, no glow, no noise or paper textures.
- Evidence first, wit second. Home pages may be playful; documentation, CLI output and errors are exact and never joke.
- Code is the source of truth. Tokens live in `packages/tokens/src` as DTCG JSON, the mark geometry in `packages/brand/src/geometry.mjs`, the components in `packages/ui/src/components.css`. When this document and the code disagree, the code is right and this document is fixed in the same change.

## Voice and copy

EHLO Guild writes like a good postmaster: exact about hosts, ports, codes and dates, with dry humor on the counter and none in the logbook.

- Home pages and section openers may use postal wordplay that is also true: "Run your own post office.", "Return to sender, with the reason.", "No middleman, no stamps required." One line of wit per block at most.
- Documentation, CLI output, errors and JSON never use wordplay. Lead with the object and the observation: "connect timed out after 10s on port 25; outbound 25 may be blocked on this network".
- Name the reply code and the stage: "The greeting was 554 after 18ms".
- Sentence case for titles, buttons and navigation. Uppercase only for the eyebrow, stamp captions, rubber stamps and postmark lettering.
- Names: the organization is "EHLO Guild"; the GitHub owner and package scope are `ehloguild`; project names are lowercase as written, also at the start of a sentence: smtpcheck.
- SMTP commands and extensions are uppercase (EHLO, STARTTLS, AUTH). In prose they are plain text, in commands and output they are code.
- Status words: Delivered (2xx), Deferred (4xx), Returned (5xx), Unsorted (no result) on rubber stamps; Ok, Warn, Fail, Unknown in tables and lists.
- Dates in ISO 8601 in output and docs (`2026-12-28 09:00 UTC`); postmarks print `28 NOV` over `2026`.
- Examples use reserved names and addresses only: `example.com`, `example.net`, `example.org`, `203.0.113.0/24`, `2001:db8::/32`. Secrets are named by environment variable.
- No exclamation marks, no emoji, no marketing adjectives (powerful, seamless, robust, blazing).

| Context | Write                                                              | Avoid                        |
| ------- | ------------------------------------------------------------------ | ---------------------------- |
| Hero    | Run your own post office.                                          | The ultimate email platform! |
| Section | Return to sender, with the reason.                                 | Smart error insights         |
| Failure | connect timed out after 10s on port 25; outbound 25 may be blocked | Oops! Something went wrong   |
| Status  | Delivered 250, Deferred 451, Returned 550, Unsorted                | Healthy, Degraded, Dead      |
| Empty   | No mail in this tray yet.                                          | Nothing to see here!         |

## Logo

The mark is a postage stamp. A perforated paper margin holds an airmail blue face; on the face, four bars draw an SMTP exchange: client lines start at the left, server replies end at the right, and the last reply is coral.

- Geometry, in a 32-unit box (`packages/brand/src/geometry.mjs`): paper 2 to 30 with perforation holes of radius 1.2 every 4 units along each edge, centered on the edge; face 5 to 27, corner radius 0.6; bars 3 units high, 4.4 apart, first bar centered at y 9.4, from x 7.5 (client) or to x 24.5 (server). Bars from the top: client to 16, server from 12, client to 19, server from 17.5 (the reply).
- Colors are printed ink and do not change with the theme: `stamp-paper` (#fbf8f1) margin and bars, `stamp-edge` (#d8ccb3) a 0.4-unit hairline 0.4 inside the paper edge so the stamp holds on paper grounds, `stamp-airmail` (#2451b3) face, `stamp-reply` (#ff9478) reply bar.
- `packages/brand/assets/mark.svg` is generated by `just build` and is the source of every logo file: favicon, navbar logo in both themes, README image.
- `just raster` (macOS with Chrome and Pillow) renders it into committed PNGs with transparent backgrounds: `packages/brand/assets/png/mark-{16,32,64,128,256,512,1024}.png`, the lockups `lockup-on-light.png` (ink text, for light grounds) and `lockup-on-dark.png` (paper text, for dark grounds) at 2x, and the favicon set in `packages/brand/assets/favicons`. Use the PNGs where SVG or web fonts are not available: slides, social profiles, documents. Rerun it after any change to the mark or the lockup.
- Lockup: the mark, a gap of a quarter of its width, and the name in Bricolage Grotesque weight 800, letter-spacing -0.02em to -0.03em: "EHLO Guild" for the organization, the project name for a project.
- Never recolor the face or the bars, remove the perforations, add a wordmark inside the stamp, rotate the mark or put a postmark over it.
- Minimum size 16px. Clear space: one perforation pitch (4 units) on every side.
- A project uses the guild mark. A project's own identity is its stamp (Components, Stamp) with its port and name.

## Color

Light (day shift) is the first theme and the fallback; dark (night shift) applies under `prefers-color-scheme: dark` or `data-theme="dark"`. `just check` fails when a pair in `packages/tokens/src/contrast.json` falls below its floor in either theme, in the brand layer and in the console layer (Layers): 4.5:1 for text, 3:1 for marks and control borders.

- Grounds: `surface` (envelope paper #f3ede0 / night navy #111521), `surface-raised` for cards, envelopes, receipts and inputs, `surface-sunken` for code blocks, table headers and the docs sidebar, `surface-hover` for hover and selection, `highlight` for hover on `surface-sunken`.
- Ink: `ink` (#1c1914 letterpress / #f1ead9 paper) for text, borders of stamps, envelopes and buttons, and the hard shadow in light; `ink-muted` for metadata, timings and table headers. Nothing lighter than `ink-muted` carries text.
- Brand:
  - `airmail` blue is the guild color: the primary button fill, the stamp face of the mark, the blue of the airmail stripe. `airmail-text` is the link and highlighted-word color; `on-airmail` is text on an airmail fill.
  - `vermilion` appears only in the airmail stripe and the mark's reply bar, always next to airmail blue. Alone it reads as an error.
  - `kraft` is parcel paper: the eyebrow chip and the left rule of a note, with `on-kraft` text.
  - `cancel` is postmark ink: postmark rings, lettering and cancellation waves. In light it is drawn with `mix-blend-mode: multiply`, like ink on paper.
- Stamp inks (`stamp-airmail`, `stamp-vermilion`, `stamp-kraft`, `stamp-ink`, `stamp-paper`, `on-stamp-kraft`, `stamp-reply`) are the same in both themes: printed stamps do not change with the light.
- Status follows the SMTP reply class and always carries an icon and a word: `ok` green (2xx), `warn` amber (4xx), `fail` red (5xx), `unknown` (`ink-muted`, dashed) for no result. Each has a `-soft` ground for badges. Airmail blue never means success; vermilion never means failure.
- `danger` is for destructive buttons and form errors only.
- Focus is `focus` (`airmail-text`): a 2px solid ring offset 2px to 3px.

## Layers: counter and sorting floor

One token set serves two layers. The counter is what the public sees; the sorting floor is where operators work all day.

- Counter (`brand`, the default): home pages, documentation sites, READMEs, share images and CLI output. Everything else in this document describes it.
- Sorting floor (`console`): the self-hosted platform UI for messages, queues, domains, logs and settings. `data-layer="console"` on the app root, or on any subtree, switches it on; it works with `data-theme` on the same element, above it or below it.
- The console overrides grounds, lines and ink only: `surface` (white / graphite #0f1116), `surface-raised`, `surface-sunken`, `surface-hover`, `highlight`, `line`, `line-strong`, `control-border`, `ink` and `ink-muted`, in `packages/tokens/src/layer.console.light.json` and `layer.console.dark.json`. Tokens that reference them follow (`ink-inverse`, `unknown`, `unknown-soft`, the shadows).
- It keeps `airmail`, `airmail-text`, `focus`, the status colors and their soft grounds, `danger`, the stamp inks, the type families, spacing and radii. A component written against `--eg-color-surface` works in both layers without a variant.
- Postal objects recede on the floor. No airmail band, stamps, postmarks or envelopes. The session receipt stays as the timeline of one message or session; the rubber stamp appears once, on the verdict of one message; lists and tables use status.
- No hard offset shadow and no press shift: controls and cards carry a `line` or `control-border` hairline, and only floating layers cast `shadow-lg`.
- Type: IBM Plex Sans on the UI scale and IBM Plex Mono for every address, host, id, code and timing. Bricolage Grotesque appears only in the lockup.
- Copy on the floor follows the documentation voice: no wordplay.
- The build fails when a layer file names a token its theme file does not define, when the two layer files hold different tokens, or when a pair in `contrast.json` falls under its floor in any layer and theme (brand and console, light and dark).

## Typography

Three families, all OFL 1.1 on Google Fonts:

- Bricolage Grotesque (`font-family-display`) for display lines, docs h1, stamp values and names, rubber stamps, and the lockup. Weights 700 and 800.
- IBM Plex Sans (`font-family-sans`) for prose and UI. Weights 400, 500 and 600.
- IBM Plex Mono (`font-family-mono`) for commands, transcripts, codes, hosts, ports, numbers, the eyebrow, stamp captions and postmark lettering. Weights 400 to 600, tabular figures.

Scales (size/line height in px):

- Marketing: `display-xl` 76/72 weight 800, `display-l` 52/54 800, `display-m` 34/38 700, `lead` 20/31, `eyebrow` 12/16 mono 600 uppercase with 0.12em tracking.
- Docs: `doc-title` 32/40 (display, 700), `doc-h2` 22/30, `doc-h3` 17/26, `doc-body` 16/28, `doc-small` 14/22.
- UI: `heading` 15/22, `body` 14/20, `label` 13/18, `caption` 12/16.
- Data: `code` 13.5/22, `data` 13/20, `data-s` 11/16.

A display line may set one phrase in `airmail-text` ("Run your own post office." with "post office." in blue). Mono marks what a machine reads or writes, plus the postal labels listed above.

## Components

`packages/ui/src/components.css` holds every component as plain CSS on the tokens, with the `eg-` prefix. `just preview` shows each one in both themes; `?story=<section id>` isolates one section.

- Airmail band (`eg-airmail`): an 8px diagonal stripe of vermilion, paper and airmail blue. One per page, at the very top. Never under text.
- Eyebrow (`eg-eyebrow`): a kraft chip in mono uppercase above a section title ("Guides", "Components"). One per section.
- Button (`eg-button`, `--primary`, `--sm`): 2px ink border, `radius-md`, `shadow-stamp` (3px hard offset), weight 600. Primary is airmail with `on-airmail` text; secondary is paper. Pressed, it moves 3px down and right and loses the shadow. One primary per view.
- Stamp (`eg-stamp` > `eg-stamp-cols` > `eg-stamp-sheet` > `eg-stamp-face`): a perforated paper margin and a colored face with a caption (what the port is for), the value (the port number in display 800) and the name. Faces: airmail (default), `--vermilion`, `--kraft`, `--ink`. Stamps list projects; the face value is the port the tool speaks to, or the one it is best known for.
- Postmark (`eg-postmark`, `--wide` with cancellation waves): a ring with lettering on top (who) and bottom (result or version), the date in the middle, in `cancel` ink, rotated -9deg. Drawn over a stamp or an envelope corner, never alone as a badge. The preview builds it from `data-postmark`, `data-top`, `data-bottom`, `data-day` and `data-year`.
- Rubber stamp (`eg-rubber`, `--ok`, `--warn`, `--fail`, `--unknown`): the verdict of one session or check: the word in display 800 uppercase and the reply code in mono, double ruled, rotated -4deg. One per result.
- Status (`eg-status`, `--ok`, `--warn`, `--fail`): icon and word on a soft ground, for tables and lists where a rubber stamp is too loud. Icons: Lucide `circle-check`, `triangle-alert`, `circle-x`, `circle-dashed`.
- Session receipt (`eg-receipt`): the signature component; see below.
- Envelope (`eg-envelope`, `--airmail`): a card for one target with an address list (`eg-address`: From, To, Via, Stage, Reply, Reason), the stamp and postmark in the corner (`eg-envelope-top`, `eg-envelope-corner`), and the rubber stamp. The airmail edge is for hero use only.
- Install line (`eg-install`): one command on `surface-sunken` with a dashed border, the `$` prompt in `airmail-text` outside the copyable text, and a Copy button (`eg-copy`) that copies the command and reads "Copied" for 1.5 seconds. In Hugo the `install` shortcode draws it and the kit's head partial carries the copy script. One per page, for the command the page asks the reader to run.
- Note (`eg-note`): a dashed card with a kraft left rule and a "Note" eyebrow. For facts that prevent a wrong conclusion, not for tips.
- Key (`eg-kbd`): mono keycap on `surface-sunken`.
- Home page layout: `eg-hero` (two columns: the text and the hero object, one column under 860px), `eg-hero-object` (a large stamp, `eg-stamp--lg`, with a wide postmark across its lower edge, never over the name), `eg-display` (the display-l headline, one phrase in `em` set in `airmail-text`), `eg-lead`, `eg-actions`, and `eg-section` with `eg-title` for the blocks below the hero. Hextra's own hero shortcodes are not used.
- Docs utilities: `eg-example` with `eg-example-stage` (the dashed frame that shows a live component above its HTML), `eg-swatch` (a color chip in reference tables), `eg-sr` (text for assistive technology only).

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

- `C:` lines are what the tool sent (`eg-c`, `airmail-text`), `S:` lines what the server replied (`eg-s`, `ink-muted` prefix). Indented lines are facts the tool derived.
- Timings sit in a right-aligned column in `ink-muted` (`eg-dim`); the total sits under a dashed rule. A stage that never ran is absent, not zero.
- Check words use `eg-ok`, `eg-warn` and `eg-fail`. Reply codes are not colored; the rubber stamp or status word next to the receipt carries the verdict.
- The receipt has a dashed rule under its header and a torn bottom edge. The header names "Session receipt" (uppercase) and the target (as written, never uppercased).
- On a terminal the tool prints the same layout without the header and the tear, with color only when stdout is a TTY and `NO_COLOR` is unset.

## Layout

- 4px base spacing (`space-1` to `space-24`). Docs use up to `space-12`; home pages add `space-16` and `space-24`.
- Home page: the airmail band, the navbar with the lockup and a 2px ink rule under it, then the hero (`eg-hero`): eyebrow, headline, lead, two buttons, the install line, and the hero object: the project's large stamp with a postmark, or an airmail envelope on the guild home page. Then a stamp sheet of the projects, then sections each opened by an eyebrow and a display-m title.
- Docs: sidebar 256px on `surface-sunken`, a reading column of at most 720px, an on-this-page list. Docs h1 is display 700; h2 has a dashed `line-strong` rule under it. Docs use receipts, rubber stamps, notes and the install line; stamps, postmarks and envelopes stay on home pages.
- Controls: `control-md` (32px) in docs and tools, `control-lg` (40px) for buttons on home pages.
- Radii are paper-small: `radius-xs` 1px for stamp faces, `radius-sm` 3px, `radius-md` 4px for buttons and code, `radius-lg` 6px for cards and envelopes.
- Shadows: `shadow-stamp` (hard 3px offset) for stamps, envelopes and buttons; `shadow-sm` for cards at rest; `shadow-lg` for floating layers. Nothing else casts a shadow.
- Rules: solid `line` hairlines between rows, dashed `line-strong` for tear lines, receipt headers, docs h2 and notes. Never a dashed border on a control.

## Code and commands

- Code blocks: IBM Plex Mono `code` on `surface-sunken` inside a `line` border, `radius-md`. The file name, when there is one, is a `caption` line above the code with a dashed rule under it.
- No syntax colors: comments are `ink-muted`, keywords weight 600, everything else `ink`. Hue stays with status and brand.
- A copyable command never contains the prompt sign; the prompt is drawn with `user-select: none`.
- A long line scrolls inside its block, never the page.

## Documentation sites

Docs sites are Hugo with the Hextra theme. `just hugo-kit <docs-dir>` writes into the site:

- `assets/css/custom.css`: `packages/tokens/dist/hextra.css` (Hextra mapped onto the tokens, fonts, code, the hero headline and button) followed by `packages/ui/src/components.css`. Generated; a project adds no CSS of its own.
- `layouts/_shortcodes/`: `install` (`command=`), `receipt` (`target=`, `title=` defaulting to "Session receipt", inner HTML with the `eg-c`, `eg-s`, `eg-dim`, `eg-ok`, `eg-warn`, `eg-fail` spans), `rubber` (`status=`, `word=` defaulting to the status word, `code=`), `status` (`status=`, `word=`), `stamp` (`port=`, `name=`, `caption=`, `face=`, `size=lg`, `href=`), `postmark` (`day=`, `year=`, `top=`, `bottom=`, `wide=`), `note` (`label=`, inner Markdown), `example` (`source=`, `label=`, inner HTML). A missing required parameter (`command`, `target`, `port` and `name`, `day` and `year`) or a `status` or `face` outside its list stops the build.
- `layouts/_partials/custom/head-end.html`: the three font families from Google Fonts. Fonts are not imported from CSS, because Hugo bundles `custom.css` after Hextra's rules and a late `@import` is ignored.
- `static/images/logo.svg`, `static/images/logo-dark.svg` and `static/favicon.svg`: the mark.
- `templates/hugo/hugo.yaml` lists the settings to merge by hand. Hextra's `.dark` class switches the theme in docs sites.
- Feature cards and hero elements carry no inline `style=` colors or gradients.
- Every page has a Markdown version and the site serves `llms.txt`.
- `static/favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `android-chrome-192x192.png` and `android-chrome-512x512.png` from `packages/brand/assets/favicons`, rasterized from the mark by `just raster` (macOS with Chrome and Pillow) and committed. A site's `site.webmanifest` uses `surface` (#f3ede0) for `theme_color` and `background_color`.

## READMEs

GitHub loads no fonts or CSS, so a README carries the mark, the order and the voice. Every repository starts from `templates/README.md`:

1. The mark (`mark.svg`, 48px). It is the same in both GitHub themes.
2. `# <project>`, then one sentence: what it does and its scope.
3. One short paragraph of facts, then one links line (Documentation, Quickstart, the main reference, API docs).
4. Real output in a fenced block with no language, using reserved names.
5. `## Install`, `## Use`, `## With AI agents` (when the project ships a skill or JSON contract), `## Scope`, `## Project`.

- No emoji, no badge walls (license and latest release at most), no screenshots of text. Wordplay is allowed in the one-sentence description only if it is also exact.

## Motion

- Hover: fills and colors at `duration-fast` (120ms) with `ease-out`. Press: buttons move 3px and lose their shadow at `duration-fast`.
- Postmarks, rubber stamps and stamps do not animate in docs. On a home page a postmark may land once (scale from 1.15 to 1 and fade in, `duration-slow`), never loop.
- Under `prefers-reduced-motion: reduce` every duration token is 0s and keyframed animations are removed.

## Themes

- Pages built on `tokens.css`: light by default, dark under `prefers-color-scheme: dark`; `data-theme="light"` or `"dark"` on any element forces a theme for that subtree. No `dark:` variant, no per-component theme prop.
- Docs sites: Hextra's `.dark` class, bound to the same tokens by `hextra.css`.
- A new color token goes into both theme files with the grounds it reads on and its pairs in `contrast.json`. Stamp inks keep the same value in both files.
- `data-layer="console"` switches the sorting floor on any subtree and combines with `data-theme` (Layers). In docs sites it follows Hextra's `.dark` class.

## Iconography

- Lucide, outline, 16px with stroke 2 in UI, 20px with stroke 1.75 on home pages, `currentColor`.
- Status icons are fixed (Components, Status). No icon-only control without an accessible name.
- No clip art: no envelopes, pigeons, mailboxes or @ signs as illustrations. The postal objects in Components are the only illustrations.

## Do and don't

- Do use a postal object only where it stands for something: tool, date, verdict, session, target.
- Do keep vermilion next to airmail blue.
- Do set every command, code, host, port and timing in IBM Plex Mono.
- Do keep docs, errors and CLI output free of jokes.
- Don't add paper textures, noise, wax seals, sepia filters or torn-paper images.
- Don't use the airmail band more than once per page or under text.
- Don't color a status with brand colors or a brand element with status colors.
- Don't give a project its own logo; give it a stamp.

## Implementation

| Path              | What                                                                                                                                                                                                                                                                |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/tokens` | DTCG JSON in `src/` (`base.json`, `theme.light.json`, `theme.dark.json`, `layer.console.light.json`, `layer.console.dark.json`, `contrast.json`), built by Style Dictionary 5.8.0 into `dist/tokens.css`, `tailwind.css`, `hextra.css`, `index.js`, `contrast.json` |
| `packages/brand`  | The mark geometry (`src/geometry.mjs`) and the generated `assets/mark.svg`                                                                                                                                                                                          |
| `packages/ui`     | `src/components.css`: every component, plain CSS on the tokens                                                                                                                                                                                                      |
| `preview`         | The living style guide served by `just preview` (`serve.mjs`, no dependencies)                                                                                                                                                                                      |
| `docs`            | The documentation site (Hugo + Hextra), themed by `just docs-kit`; its kit files and `data/eg` token data are committed and checked by `just check`                                                                                                                 |
| `templates`       | `README.md` and the Hugo + Hextra kit                                                                                                                                                                                                                               |

- `dist/tokens.css`: `--eg-*` variables, light first, dark under `prefers-color-scheme: dark`, `[data-theme]` on any element, the console overrides under `[data-layer="console"]`, durations 0s under reduced motion.
- `dist/tailwind.css`: a Tailwind CSS 4 `@theme inline` block without the default palette.
- `dist/hextra.css`: the Hextra mapping, including Hextra's primary color derived from `airmail`.
- `dist/index.js`: resolved values for SVG generation and other places without CSS variables; `tokens.layers.console.light` and `.dark` hold the full console set.
- The build stops when the theme files hold different tokens, a layer file overrides a token its theme does not define or the two layer files differ, a theme file holds anything but color and shadow, a text style lacks a size, line height or weight, or a contrast pair is under its floor. Colors appear only in token files and the generated mark; the `#000` and `#0000` values in `components.css` are mask alpha, not colors, and `.pv-readme` in `preview/preview.css` imitates GitHub's light README colors.
