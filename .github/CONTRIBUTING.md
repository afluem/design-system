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

Requirements: Node.js 22, pnpm 12 (through `corepack enable`) and
[just](https://github.com/casey/just).

```
just install   # pnpm install --frozen-lockfile
just storybook # every component on http://localhost:6006/
just fmt       # Biome format and lint fixes
just check     # Biome, the contrast gate, the mark, the type scale gate, React typecheck and tests, the packed packages, the Storybook build
just visual    # every story against its reference screenshot, plus axe (needs Docker)
```

`dist/` is generated and not committed. Merging to `main` publishes the
Storybook to GitHub Pages.

## Releases

`@afluem/tokens`, `@afluem/ui` and `@afluem/react` are published to npm;
`@afluem/ui` and `@afluem/react` always share a version.

- A change to one of them comes with a changeset (`just changeset`): the
  packages, the bump and one sentence for the changelog. Before 1.0 a
  breaking change is a minor bump.
- To release, a maintainer runs `just version`, which turns the pending
  changesets into versions and `CHANGELOG.md` entries, commits the result
  to `main`, and starts the `release` workflow by hand. It runs
  `just check`, packs the three packages and publishes the versions npm
  does not have yet, tokens first.
- Publishing uses npm trusted publishing: no token is stored anywhere. Each
  package on npmjs.com names this repository, the workflow `release.yml`
  and the environment `npm-publish` as its trusted publisher, with
  `npm publish` among the allowed actions, and the `npm-publish` environment
  on GitHub requires a maintainer's approval.
- npm sets up a trusted publisher only for a package that already exists,
  so the first version of a new package is published by hand: `just pack`,
  then `npm publish ./dist-packages/<file>.tgz --access public` from a
  logged-in machine with two-factor authentication, tokens first. A trusted
  publisher that does not publish within 2 days of being set up expires, so
  it is configured right before the next release, not earlier.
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
- A changeset when the change reaches a published package.
- `just check` and `just visual` passing. When the change is meant to be
  seen, run `just visual-update` and include the changed reference
  screenshots; the image diff is how the change gets reviewed. When
  `visual` fails in CI, the `visual-report` artifact of the run holds the
  expected, actual and diff images.
- A bump of `@playwright/test` also updates `playwright_version` and the
  image digest in the `justfile` (`docker buildx imagetools inspect
  mcr.microsoft.com/playwright:v<version>-noble`), then regenerates the
  references.
