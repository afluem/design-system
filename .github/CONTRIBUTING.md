# Contributing

The most useful report is a place where the system and its rules disagree:
a component that breaks a rule in `design.md`, a color pair that reads
poorly although the contrast gate passes, or a docs site that needs a
style the kit does not have. Please include the page or component, both
themes when color is involved, and a screenshot or the HTML.

## Scope

Postmaster is the identity of EHLO Guild: tokens, the stamp mark, the CSS
components (including the console kit of the self-hosted platform), the
Hugo kit and the rules in `design.md`. A new component stands for one
object (a tool, a date and result, a verdict, a session, a target) or
supports one; a new color token names the grounds it reads on and its
pairs in `packages/tokens/src/contrast.json`. Project-specific styles
belong here only when a second project needs them.

## Development

Requirements: Node.js 22, pnpm 12 (through `corepack enable`), Go 1.27 for
the docs site, and [just](https://github.com/casey/just).

```
just install   # pnpm install --frozen-lockfile
just preview   # the living style guide on http://127.0.0.1:4321/preview/
just docs      # the documentation site on http://localhost:1313/
just fmt       # Biome format and lint fixes
just check     # Biome, the contrast gate, the mark, the docs kit, a docs build
```

`dist/` is generated and not committed. After a change to tokens,
components, the mark or the Hugo templates, run `just docs-kit` and
commit what it writes under `docs/`.

Coding agents: see [AGENTS.md](../AGENTS.md).

## Pull requests

- One change per pull request.
- A title in [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)
  form with a scope from `AGENTS.md`, for example
  `fix(ui): keep the receipt tear inside the card`.
- `design.md` and the matching page under `docs/content` updated in the
  same pull request when a rule changes; a new component or variant also
  added to `preview/index.html`.
- `just check` passing.
