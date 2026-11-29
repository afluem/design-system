set shell := ["bash", "-euo", "pipefail", "-c"]


[private]
default:
    @just --list

[doc("Install the pinned dependencies from the lockfile")]
install:
    pnpm install --frozen-lockfile

[doc("Build the tokens into packages/tokens/dist, then regenerate the mark files")]
build:
    pnpm --filter @afluem/tokens build
    pnpm --filter @afluem/brand build

[doc("Rasterize the mark into favicons and transparent PNG marks and lockups (macOS, needs Chrome and Pillow); commit the result")]
raster: build
    packages/brand/raster.sh

[doc("Format and fix lint in place")]
fmt:
    pnpm exec biome check --write .

[doc("Lint, token build with the contrast gate, mark up to date, the type scale gate, React typecheck and tests, and the Storybook build")]
check:
    pnpm exec biome ci .
    pnpm --filter @afluem/tokens build
    pnpm --filter @afluem/brand check
    pnpm --filter @afluem/ui check
    pnpm --filter @afluem/react typecheck
    pnpm --filter @afluem/react test
    pnpm --filter @afluem/storybook typecheck
    just storybook-build

[doc("Build the tokens, then serve the Storybook on http://localhost:6006/")]
storybook: build
    pnpm --filter @afluem/storybook dev

[doc("Build the Storybook into storybook/dist, the site the Pages workflow publishes")]
storybook-build: build
    pnpm --filter @afluem/storybook build

