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
just check     # Biome, the contrast gate, the mark, the type scale gate, React typecheck and tests, the Storybook build
just visual    # every story against its reference screenshot, plus axe (needs Docker)
```

`dist/` is generated and not committed. Merging to `main` publishes the
Storybook to GitHub Pages.

Coding agents: see [AGENTS.md](../AGENTS.md).

## Pull requests

- One change per pull request.
- A title in [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)
  form with a scope from `AGENTS.md`, for example
  `fix(ui): keep the receipt tear inside the card`.
- `design.md` and the matching story updated in the same pull request when
  a rule changes; a new component or variant also gets a story.
- `just check` and `just visual` passing. When the change is meant to be
  seen, run `just visual-update` and include the changed reference
  screenshots; the image diff is how the change gets reviewed. When
  `visual` fails in CI, the `visual-report` artifact of the run holds the
  expected, actual and diff images.
- A bump of `@playwright/test` also updates `playwright_version` and the
  image digest in the `justfile` (`docker buildx imagetools inspect
  mcr.microsoft.com/playwright:v<version>-noble`), then regenerates the
  references.
