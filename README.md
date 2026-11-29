<img alt="EHLO Guild" src="packages/brand/assets/mark.svg" width="48" height="48">

# Postmaster

The EHLO Guild design system: tokens, the stamp mark, CSS components and a
Hugo kit for public pages, docs sites and the self-hosted console.

[Live components and docs](https://ehloguild.github.io/design-system/) |
[Console kit](https://ehloguild.github.io/design-system/docs/components/console/) |
[Rules](design.md)

## Use

```
just install
just docs                         # docs site with live reload on http://localhost:1313/
just hugo-kit ../<project>/docs   # theme a project's Hugo + Hextra site
just check                        # lint, contrast gate, mark, docs kit, docs build
```

Requires Node.js 22, pnpm 12, Go 1.27 and `just`.

## Project

Pre-release: tokens and class names may change before v1.0.
[Contributing](.github/CONTRIBUTING.md) | [Security](.github/SECURITY.md) |
[Apache-2.0](LICENSE)

Fonts (Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono) load from Google
Fonts under the SIL Open Font License 1.1.
