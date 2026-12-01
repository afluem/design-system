# Contributing

The most useful report is a place where the system and its rules disagree:
a component that breaks a rule in `design.md`, or a color pair that reads
poorly although the contrast gate passes. Please include the page or component, both
themes when color is involved, and a screenshot or the HTML.

## Scope

The Afluem design system is the identity of Afluem: tokens, the
stamp mark, the CSS components (including the console kit of the
self-hosted platform) and the rules in `design.md`. Docs sites are built
in a separate Hugo template repository. A new
component stands for one object (a tool, a date and result, a verdict, a
session, a target) or supports one; a new color token names the grounds it
reads on and its pairs in `packages/tokens/src/contrast.json`.
Project-specific styles belong here only when a second project needs them.

## Development

Requirements: Node.js 26, the active LTS (`.nvmrc`; `nvm install` reads
it), pnpm 12 and [just](https://github.com/casey/just). Node.js 26 ships
without corepack, so pnpm is installed on its own; `packageManager` in
`package.json` names the version.

```
just install   # pnpm install --frozen-lockfile
just storybook # every component on http://localhost:6006/
just fmt       # Biome format and lint fixes
just check     # Biome, the contrast gate, the mark, the type scale gate, React typecheck and tests, the packed packages, the Storybook build
just visual    # every story against its reference screenshot, plus axe (needs Docker)
```

`dist/` is generated and not committed. The Storybook on GitHub Pages is
the Storybook of the latest release: it is deployed after a release is
published (Releases, below), not on every merge to `main`.

## Releases

`@afluem/tokens`, `@afluem/brand`, `@afluem/ui`, `@afluem/react` and
`@afluem/email` are published to npm and share one version, the version
of this repository.

- Commit titles decide the release. A `feat` or a `fix` (also `perf` and
  `revert`) that touches anything outside `.github`, `storybook` and
  `templates` goes into the next version, and its title is the line readers
  get in `CHANGELOG.md`, so it says what changed for someone using the
  package. `feat` is a minor bump and `fix` a patch; before 1.0 a breaking
  change (`!` and a `BREAKING CHANGE:` footer) is a minor bump. Other types
  release nothing: a `refactor` that changes what a package ships is a
  `fix` or a `feat`.
- To release with none of those, a commit that changes a file outside the
  three ignored folders carries `Release-As: <version>` on a line of its
  own in the message body. The title alone does not do it, and neither
  does an empty commit.
- On every push to `main`, the `release` workflow runs
  [release-please](https://github.com/googleapis/release-please), which
  opens or updates one pull request, `chore(main): release <version>`,
  with the six `package.json` versions, `.release-please-manifest.json`
  and `CHANGELOG.md`, which Biome leaves alone because release-please
  writes it. `ci` runs on it as on any pull request.
- Merging that pull request is the release: the workflow tags
  `v<version>`, writes the GitHub release, runs `just check` on the tag,
  packs the five packages and publishes the versions npm does not have
  yet, tokens first. Once they are published it builds the Storybook from
  the same tag and deploys it to GitHub Pages (`pages.yml`, which can also
  be started by hand on `main` to deploy the site alone). Started by hand
  on `main`, the `release` workflow skips release-please and publishes
  what npm lacks, to finish a release whose publish failed.
- Publishing uses npm trusted publishing: no token is stored anywhere. Each
  package on npmjs.com names this repository, the workflow `release.yml`
  and the environment `npm-publish` as its trusted publisher, with
  `npm publish` among the allowed actions, and the `npm-publish` environment
  on GitHub requires a maintainer's approval.
- npm sets up a trusted publisher only for a package that already exists,
  so the first version of a new package is published by hand: `just pack`,
  then `npm publish ./dist-packages/<file>.tgz --access public` from a
  logged-in machine with two-factor authentication, and its `package.json`
  joins `extra-files` in `release-please-config.json`. A trusted publisher
  that does not publish within 2 days of being set up expires.
- `just pack` writes the same tarballs to `dist-packages/` for a look
  before releasing.

Coding agents: see [AGENTS.md](../AGENTS.md).

## Pull requests

- One change per pull request.
- A title in [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)
  form with a scope from `AGENTS.md`, for example
  `fix(ui): keep the receipt tear inside the card`.
- `design.md` and the matching story updated in the same pull request when
  a rule changes; a new component or variant also gets a story.
- `feat` or `fix` as the type when the change reaches a published package
  (Releases, above).
- `just check` and `just visual` passing. When the change is meant to be
  seen, run `just visual-update` and include the changed reference
  screenshots; the image diff is how the change gets reviewed. When
  `visual` fails in CI, the `visual-report` artifact of the run holds the
  expected, actual and diff images.
- A bump of `@playwright/test` also updates `playwright_version` and the
  image digest in the `justfile` (`docker buildx imagetools inspect
  mcr.microsoft.com/playwright:v<version>-noble`), then regenerates the
  references.
