<img alt="Afluem" src="packages/brand/assets/mark.svg" width="48" height="48">

# Afluem design system

Tokens, the stamp mark, CSS components and a Hugo kit for Afluem, the open
email platform where agents and people build journeys: its public pages,
docs sites and self-hosted console.

[Storybook](https://ehloguild.github.io/design-system/) | [Rules](design.md)

## Use

```
just install
just storybook                    # every component on http://localhost:6006/
just hugo-kit ../<project>/docs   # theme a project's Hugo + Hextra site
just check                        # lint, contrast gate, mark, Hugo kit, Storybook build
```

Requires Node.js 22, pnpm 12, Go 1.27 and `just`.

## Project

Pre-release: tokens and class names may change before v1.0.
[Contributing](.github/CONTRIBUTING.md) | [Security](.github/SECURITY.md) |
[Apache-2.0](LICENSE)

Fonts (Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono) load from Google
Fonts under the SIL Open Font License 1.1.
