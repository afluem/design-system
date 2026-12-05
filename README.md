<img alt="Afluem" src="packages/brand/assets/mark.svg" width="48" height="48">

# Afluem design system

Tokens, the stamp mark and CSS components for Afluem, the open-source
email infrastructure platform for teams that send millions of emails a
month from their own IPs and cannot pay per-message prices: its public
pages, docs sites and self-hosted Infrastructure console.

[Storybook](https://afluem.github.io/design-system/) | [Rules](design.md)

## Use

Five packages on npm, released together under one version
([changelog](CHANGELOG.md)):

| Package          | What                                                             |
| ---------------- | ---------------------------------------------------------------- |
| `@afluem/tokens` | `tokens.css`, a Tailwind CSS 4 theme and resolved values         |
| `@afluem/brand`  | The mark as SVG and PNG, the avatar, favicons and page icons     |
| `@afluem/ui`     | `components.css`: every component as plain CSS, and fonts        |
| `@afluem/react`  | The console components in React, on Base UI and those classes    |
| `@afluem/email`  | The emails, in React Email: the newsletter, its blocks, starters |

```
npm install @afluem/react @afluem/ui @afluem/tokens
```

## Develop

```
just install
just storybook   # every component on http://localhost:6006/
just check       # lint, contrast gate, mark, type scale gate, React typecheck and tests, packed packages, Storybook build
just visual      # every story against its reference screenshot, plus axe (needs Docker)
```

Requires Node.js 26, pnpm 12 and `just`.

## Project

Pre-release: tokens and class names may change before v1.0.
[Contributing](.github/CONTRIBUTING.md) | [Security](.github/SECURITY.md) |
[Apache-2.0](LICENSE)

Fonts (Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono) ship with
`@afluem/ui/fonts.css` from the fontsource packages, under the SIL Open Font
License 1.1. Nothing loads from a third party.
