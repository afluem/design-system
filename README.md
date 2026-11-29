<img alt="Afluem" src="packages/brand/assets/mark.svg" width="48" height="48">

# Afluem design system

Tokens, the stamp mark and CSS components for Afluem, the open email
platform where agents and people build journeys: its public pages, docs
sites and self-hosted console.

[Storybook](https://afluem.github.io/design-system/) | [Rules](design.md)

## Use

```
just install
just storybook   # every component on http://localhost:6006/
just check       # lint, contrast gate, mark, type scale gate, React typecheck and tests, Storybook build
just visual      # every story against its reference screenshot, plus axe (needs Docker)
```

Requires Node.js 22, pnpm 12 and `just`.

## Project

Pre-release: tokens and class names may change before v1.0.
[Contributing](.github/CONTRIBUTING.md) | [Security](.github/SECURITY.md) |
[Apache-2.0](LICENSE)

Fonts (Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono) ship with
`@afluem/ui/fonts.css` from the fontsource packages, under the SIL Open Font
License 1.1. Nothing loads from a third party.
