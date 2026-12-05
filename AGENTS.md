# AGENTS.md

Rules for agents working in this repository: the Afluem design system.
Afluem is the open-source email infrastructure platform for companies and
teams that send millions of emails a month and cannot pay per-message
prices for it: an MTA that delivers from the operator's own IPs, with
domain authentication, IP warm-up, reputation, suppressions, and DMARC
and TLS reporting, reached through an API, API keys, SMTP submission and
an MCP server. The repository is
`afluem/design-system` on GitHub.

| Path              | What                                                                             |
| ----------------- | -------------------------------------------------------------------------------- |
| `design.md`       | The rules for people and agents; read before any visual or copy change           |
| `packages/tokens` | DTCG JSON in `src/`, built by Style Dictionary into `dist/` with a contrast gate |
| `packages/brand`  | `@afluem/brand`: the mark (`src/geometry.mjs`), the page icons (`src/icons.mjs`) |
| `packages/ui`     | `src/components.css`: every component, plain CSS on the tokens                   |
| `packages/react`  | `@afluem/react`: React components on Base UI rendering the `af-*` classes        |
| `packages/email`  | `@afluem/email`: the emails in React Email, the starters and `renderNewsletter`  |
| `storybook`       | Every component and the foundations; the site published to GitHub Pages          |
| `storybook/tests` | Every story as a test (screenshots and axe) and every flow (`flows.spec.js`)     |
| `templates`       | The README template for the organization's tools                                 |

- Tokens are the source of truth. Change values only in `packages/tokens/src`;
  `dist/` is generated and not committed. `theme.dark.json` and
  `theme.light.json` hold the same color, shadow and offset tokens;
  `scale.infrastructure.json` holds the text sizes of the Infrastructure
  view, written under `[data-density="dense"]`. A new color token
  gets a description that names the grounds it reads on and its pairs in
  `src/contrast.json`. The console uses the same tokens as the public pages;
  `data-layer="console"` changes sizes only (`design.md`, Scales).
- CSS variables are `--af-<path>` (for example `--af-color-surface`).
- Postal objects carry meaning: a stamp is a tool, a rubber stamp is a
  verdict, a receipt is a session, an envelope is one target. Airmail is the only brand color in the interface; vermilion and
  kraft are printed inks (`stamp-*`). Status uses `ok` (2xx), `warn` (4xx),
  `fail` (5xx) and `unknown`, each with an icon and a word.
- The console is the Infrastructure view (`design.md`, Views): dense, for
  the people who run the mail server. Messaging is disabled in the product
  for now; its components stay in `@afluem/react` and `@afluem/email`
  because the console imports them behind a feature flag, so never delete
  them. The console does not explain itself: rules go in `design.md` and
  story descriptions, never on the page.
- Copy follows the positioning in `design.md` (Voice and copy): open source
  first, a one-line category, features by area with one line each, planned
  features marked planned, no per-message price claims.
- `@afluem/react` follows `design.md` (React): TypeScript, Base UI parts in a
  namespace, `render` instead of `asChild`, `variant` and `size` mapped to
  `af-*` classes, no CSS of its own, shortcuts only through `useShortcut`,
  links only through `useLink`, `"use client"` on every file with state,
  effects or handlers, and a colocated Vitest test for every behavior a
  screenshot cannot show. Relative imports name the file with its extension
  (`./button.tsx`, `../dialog/index.ts`); `tsc` rewrites them in `dist`. A
  test fails on any `console.error` or `console.warn`.
- `@afluem/tokens`, `@afluem/brand`, `@afluem/ui`, `@afluem/react` and
  `@afluem/email` are published with one shared version. release-please writes it from the commit titles
  (`.github/CONTRIBUTING.md`, Releases): a `feat` or `fix` that reaches a
  package releases it and its title is the changelog line; a change that
  ships nothing new to a user of the packages takes another type. Never
  edit a version, `CHANGELOG.md` or `.release-please-manifest.json` by
  hand, and never merge the release pull request or start the `release`
  workflow: releasing is the maintainer's action.
- The Storybook runs on React (`@storybook/react-vite`). One story per
  component: a component with a React component has its React story only,
  returning JSX; a public-page object without one (stamp, envelope, hero,
  small parts) has an HTML-string story under `Counter`.
  A React component belongs to one group under `storybook/stories/react/`:
  it appears in a story there and in that file's `subcomponents`, and each
  of its props has a comment, because the props table is written from them.
  The Storybook holds no full console screens: pages are composed in the
  console app, and a story shows one component or group.
- Components use only `--af-*` variables; no color literal outside the token
  files and the generated mark. Every `af-*` element is `border-box`, so a
  size token is the rendered size. Every `font-size` is a `--af-text-*-size`
  token (`design.md`, Typography); the gate in `packages/ui/check.mjs` stops
  on a raw size outside printed lettering. Stacking uses the `z-*` tokens; an
  interactive element shows the 2px `focus` ring on keyboard focus. A new
  component or variant gets a story under `storybook/stories` and an entry in
  `design.md` (Components) in the same change.
- `@afluem/email` follows `design.md` (Email): React Email 6 components
  from `react-email` only, inline styles from the `email` tokens of
  `@afluem/tokens` and the brand, no CSS file, no SVG, no web font. A new
  block kind changes the API, `TemplatePicker` and `design.md` together. A
  behavior gets a test on the rendered HTML or text in
  `packages/email/src/*.test.tsx`; the starters have a story each in
  `storybook/stories/email.stories.tsx`.
- `packages/brand/assets/mark.svg` and `avatar.svg` are generated by
  `just build`, and their PNGs by `just raster`; never edit them by hand. A geometry change goes in `src/geometry.mjs` and
  `design.md` (Logo) in the same change.
- Page icons are one brush stroke each (`design.md`, Iconography). A new or
  changed icon goes in `packages/brand/src/icons.mjs`; `just build` writes
  `packages/brand/assets/icons` and
  `packages/react/src/page-icon/drawings.ts`, which are never edited by hand.
  The alert glyphs (`ALERT_TRACES`) and the alert ring (`RING`) come from the
  same file: `just build` writes `packages/brand/assets/icons/alert`,
  `packages/react/src/alert/drawings.ts` and the ring masks of `af-alert-mark`
  in `packages/ui/src/components.css`, generated as well.
  Control glyphs stay Lucide.
- Docs sites are built in a separate Hugo template repository that consumes
  `@afluem/tokens` and `@afluem/ui`; nothing Hugo-specific lives here.
- A change to a rule updates `design.md` and, when the Storybook shows it, the
  matching story or MDX page under `storybook/stories` in the same change.
  `README.md` and `templates/README.md` follow the README rules in `design.md`.
- Node.js 26, the active LTS, runs everything: `.nvmrc`, `engines` in
  `package.json` and `node-version` in every workflow move together, and
  pnpm stops on another major (`engineStrict` in `pnpm-workspace.yaml`,
  where pnpm 12 reads its settings; it ignores them in `.npmrc`).
- Dependencies are pinned to exact versions (`saveExact` in
  `pnpm-workspace.yaml`),
  each published at least 14 days before it was added. pnpm enforces the age
  for direct and transitive packages (`minimumReleaseAge: 20160` in
  `pnpm-workspace.yaml`): an install fails on a younger lockfile entry, and
  Dependabot waits the same 14 days (`cooldown`). Never lower either setting
  to make an install pass; pick an older version.
- Fonts are self-hosted through `@afluem/ui/fonts.css`. Nothing in this
  repository loads a font, script or style from a third party at run time.

Before handing a change back:

```sh
just fmt
just check
just visual      # needs Docker; `just check-ci` runs both
```

`just visual` compares every story with its reference screenshot, runs
axe, and drives each component flow in `storybook/tests/flows.spec.js`; a
new flow on a component story gets a test there. After an intended visual change, run `just visual-update`, look at the
changed images under `storybook/tests/__screenshots__` and hand them back
with the change. Never update references to make an unintended difference
pass, and never add a line to `storybook/tests/a11y-exceptions.json` without
a reason a reviewer can check. `@playwright/test`, `playwright_version` and
the image digest in the `justfile` move together.

Commit titles follow Conventional Commits: `<type>(<scope>): <summary>`,
imperative, lowercase, at most 72 characters. Scopes: `tokens`, `brand`,
`ui`, `react`, `email`, `storybook`, `templates`, `design`.
